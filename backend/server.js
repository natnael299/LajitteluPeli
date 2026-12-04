import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import mysql from "mysql2/promise";

//initialize the app and other variables
const app = express();
const PORT = 3000;
const jwtSecret = "MY_SECRET";

//dependecies needed for the backend to function
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "DELETE", "PUT", "POST", "PATCH"],
    credentials: true,
  }),
);

//create a connection with the db
const db = await mysql.createConnection({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "",
  database: "kierratysmestari",
});

//cookie settings for tokens
const cookie_settings = {
  httpOnly: true,
  secure: true,
  sameSite: "none",
  maxAge: 60 * 60 * 2000,
};

// MIDDLEWARE
const isAuthenticated = (req, res, next) => {
  const { token } = req.cookies;
  if (!token) {
    return res.status(401).json({ message: "not authenticated" });
  }

  try {
    req.user = jwt.verify(token, jwtSecret);
    return next();
  } catch {
    return res.status(401).json({ message: "invalid token" });
  }
};

//API ENDPOINTS

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    if (rows.length < 1) {
      return res.status(401).json({ error: "Account not found" });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid Password" });
    }

    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    const token = jwt.sign(payload, jwtSecret, { expiresIn: "1h" });
    res.cookie("token", token, cookie_settings);
    return res.status(200).json(payload);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
});

app.post("/reg", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const encryptedP = await bcrypt.hash(password, 10);
    const [rows] = await db.query(
      "INSERT INTO users (username, email, password) WHERE values(?,?,?)",
      [username, email, encryptedP],
    );

    const payload = {
      id: rows.insertId,
      username: username,
      email: email,
      role: "user",
    };

    const token = jwt.sign(payload, jwtSecret, { expiresIn: "1h" });
    res.cookie("token", token, cookie_settings);
    return res.status(200).json(payload);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/logout", async (req, res) => {
  try {
    res.clearCookie("token", cookie_settings);
    return res.status(200).json({ message: "Successfully logged out!!" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/", isAuthenticated, (req, res) => {
  return res.status(200).json(req.user);
});

app.get("/categories", async (req, res) => {
  try {
    const [row] = await db.query(
      "SELECT c.*, COUNT(e.id) AS totalQ FROM aihealueet AS c JOIN esineet  AS e on e.aihealue_id=c.id GROUP BY c.id",
    );

    res.status(200).json(row);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/astiat", async (req, res) => {
  try {
    const [row] = await db.query("SELECT * from astiat");

    res.status(200).json(row);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/materials/:cate_id/:length", async (req, res) => {
  const { cate_id, length } = req.params;
  try {
    const [row] = await db.query(
      "SELECT * from esineet WHERE aihealue_id=? ORDER BY RAND() LIMIT ?",
      [Number(cate_id), Number(length)],
    );

    res.status(200).json(row);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/materialsAdmin/:cate_id/:offset/:limit", async (req, res) => {
  const { cate_id, offset, limit } = req.params;
  try {
    const [row] = await db.query(
      "SELECT * from esineet WHERE aihealue_id=? LIMIT ? OFFSET ?",
      [Number(cate_id), Number(limit), Number(offset)],
    );

    res.status(200).json(row);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/material/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [row] = await db.query("SELECT * from esineet WHERE id=?", [
      Number(id),
    ]);

    res.status(200).json(row[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/addCate", async (req, res) => {
  const body = req.body ?? {};
  const nimi = typeof body.nimi === "string" ? body.nimi.trim() : "";
  if (!nimi || nimi.length > 60) {
    return res.status(400).json({ message: "A category name is required" });
  }

  try {
    const [result] = await db.query(
      "INSERT INTO aihealueet (nimi) VALUES (?)",
      [nimi],
    );
    return res
      .status(201)
      .json({ message: "Category added", id: result.insertId });
  } catch (error) {
    return res.status(500).json({ message: "Failed to add category" });
  }
});

app.post("/addMat", async (req, res) => {
  const { aihealue_id, nimi, astia_id, selitys } = req.body ?? {};
  const categoryId = Number(aihealue_id);
  const bucketId = Number(astia_id);
  const materialName = typeof nimi === "string" ? nimi.trim() : "";
  const explanation = typeof selitys === "string" ? selitys.trim() : "";

  try {
    const [result] = await db.query(
      "INSERT INTO esineet (aihealue_id, nimi, astia_id, selitys) VALUES (?, ?, ?, ?)",
      [categoryId, materialName, bucketId, explanation],
    );
    return res
      .status(201)
      .json({ message: "Material added", id: result.insertId });
  } catch (error) {
    return res.status(500).json({ message: "Failed to add material" });
  }
});

app.put("/editMat/:id", async (req, res) => {
  const id = Number(req.params.id);
  const { aihealue_id, nimi, astia_id, selitys } = req.body ?? {};
  const categoryId = Number(aihealue_id);
  const bucketId = Number(astia_id);
  const materialName = typeof nimi === "string" ? nimi.trim() : "";
  const explanation = typeof selitys === "string" ? selitys.trim() : "";

  try {
    await db.query(
      "UPDATE esineet SET aihealue_id = ?, nimi = ?, astia_id = ?, selitys = ? WHERE id = ?",
      [categoryId, materialName, bucketId, explanation, id],
    );

    return res.status(200).json("Material updated");
  } catch (error) {
    return res.status(500).json({ message: "Failed to update material" });
  }
});

app.delete("/deleteMaterial/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {
    await db.query("DELETE FROM esineet WHERE id = ?", [id]);
    return res.status(200).json("Material deleted");
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete material" });
  }
});

/**   try {
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  } */

//Listining to the port
app.listen(PORT, () => {
  console.log("The app is running on port: ", PORT);
});
