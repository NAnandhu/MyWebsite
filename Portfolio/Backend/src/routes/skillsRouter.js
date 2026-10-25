import { Router } from "express";
import { createSkills } from "../controllers/skillsController.js";

const skillsRouter =Router();

skillsRouter.post('/create',createSkills)

export default skillsRouter;