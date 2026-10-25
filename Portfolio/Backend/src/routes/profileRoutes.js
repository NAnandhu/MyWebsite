import {Router} from 'express';
import {createProfile,updateProfile} from '../controllers/profileController.js';

const profileRouter = Router();
console.log('hai')

profileRouter.post('/createProfile',createProfile);
profileRouter.put("/updateProfile/:id", updateProfile); 
export default profileRouter;