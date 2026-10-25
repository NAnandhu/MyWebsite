import express from "express";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import contactRouter from "./src/routes/contactRouter.js";
import profileRouter from "./src/routes/profileRoutes.js";
import aboutRouter from "./src/routes/aboutRouter.js";
import experienceRouter from "./src/routes/experienceRouter.js";
import projectRouter from "./src/routes/projectRouter.js";
import skillsRouter from "./src/routes/skillsRouter.js";
dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use("/api/contact", contactRouter);
app.use("/api/profile", profileRouter);
app.use("/api/about",aboutRouter);
app.use("/api/experience",experienceRouter);
app.use("/api/project/",projectRouter)
app.use("/api/skills",skillsRouter)

app.get("/", (req, res) => {
  res.status(200).send("Server is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});