import express from "express";
// when using "type": "module". remember to include the file extension when importing from a file 
import { connectToDb } from "./database/db.js";
import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.port || 3000;

const app = express();
connectToDb();

//middleware
app.use(express.json());

app.listen(PORT, () => console.log("server up"));
