import projectModel from "../models/projectModel.js";

export const createproject = async (req,res)=>{
 try {
    const {title,description,projectImage,techstack}=req.body;
    if(! title || !description || !projectImage || !Array.isArray(techstack)){
        return res.status(400).json({message:"All Field required"});
    }else {
        const newProject =await projectModel.create({
            title,description,projectImage,techstack
        })
        return res.status(200).json({message:"Create Successfully"})
    }
    
 } catch (error) {
    return res.status(500).json({message:error.message})
 }
}

export const updateProject =async (req,res)=>{
    try {
        const {id} =req.params;
         const {title,description,projectImage,techstack}=req.body;
    if(! title || !description || !projectImage || !Array.isArray(techstack) || techstack.length===0){
        return res.status(400).json({message:"All Field required"});
    }else{
        const updateProject =await projectModel.findByIdAndUpdate(id,{
            title,description,projectImage,techstack
        },{new:true})
      return res.status(200).json({message:"Update Successfully",updateProject})
    }
        
    } catch (error) {
         return res.status(500).json({message:error.message})
    }
}