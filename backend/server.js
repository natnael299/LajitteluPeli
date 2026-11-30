import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import mysql from "mysql2/promise";

//initialize the app and other variables
const app = express();
const PORT = 3000();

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
  database: "kirjakko",
});

//cookie settings for tokens
const cookie_settings = {
  httpOnly: true,
  secure: true,
  sameSite: "none",
  maxAge: 60 * 60 * 2000,
};

//API ENDPOINTS

//Listining to the port
app.listen(PORT, () => {
  console.log("The app is running on port: ", PORT);
});
