import { Router } from "express";
import { createContact } from "../controllers/contactController.js";

const Contactrouter = Router();

Contactrouter.post("/create", createContact);

export default Contactrouter;