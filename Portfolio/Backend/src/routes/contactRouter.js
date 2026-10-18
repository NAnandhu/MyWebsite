import { Router } from "express";
import { createContact } from "../controllers/contactController.js";

const router = Router();

router.post("/create", createContact);

export default router;