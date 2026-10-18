import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import contactRouter from "./src/routes/contactRouter.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use("/api/contact", contactRouter);

app.get("/", (req, res) => {
  res.status(200).send("Server is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});