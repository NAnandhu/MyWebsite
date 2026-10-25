import skillsModel from "../models/skillsModel.js";

export const createSkills = async (req,res)=>{

     try {
        const {skillType,skill}=req.body;
        if(!skillType || !skill){
            return res.status(400).json({message:"All Field Required"})
        }else {
            const newSkills = await skillsModel.create({
                         skillType,skill
            })
        }return res.status(200).json({message:"Successfull"})
        
     } catch (error) {
        return res.status(500).json({message:error.message})
     }
}