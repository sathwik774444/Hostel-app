import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.json({ message: "API Working" });
});

app.post("/user", async (req, res) => {
  res.json({ success: true, data: req.body });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running"));
