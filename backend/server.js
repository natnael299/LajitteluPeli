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
  console.log(cate_id, length);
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
/**   try {
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  } */

//Listining to the port
app.listen(PORT, () => {
  console.log("The app is running on port: ", PORT);
});
