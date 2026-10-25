import { Router } from "express";
import { createproject, updateProject } from "../controllers/projectController.js";

const projectRouter =Router();

projectRouter.post('/create',createproject)
projectRouter.put('/update/:id',updateProject)

export default projectRouter;