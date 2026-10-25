import { Router } from "express";
import {createAbout,updateAbout} from'../controllers/aboutController.js'

const aboutRouter =Router();

aboutRouter.post('/create',createAbout)
aboutRouter.put('/update/:id',updateAbout)

export default aboutRouter;