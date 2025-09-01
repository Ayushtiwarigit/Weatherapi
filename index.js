import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./app/Dbconfig/Db.js";
import authRoutes from "./app/routes/authRoutes.js";
import weatherRoutes from "./app/routes/weatherRoutes.js";
import cors from "cors";

dotenv.config();
connectDB();

const app = express();
// const PORT = process.env.PORT || 6006;
const host = process.env.HOST;
const port = process.env.PORT || 8080;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("Mongo Error:", err));

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://192.168.0.210:5173",
    ],
    methods: ["GET", "POST", "HEAD", "PUT", "PATCH", "DELETE"],
    optionsSuccessStatus: 200,
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/weather", weatherRoutes);

app.get("/", (req, res) => {
  res.send("Hello Ayush Your Backend is Running");
});

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });

app.listen(port, () =>
  console.log(`🚀 Server is Running at http://${host}:${port}`)
);
