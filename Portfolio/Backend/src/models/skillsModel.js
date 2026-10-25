import mongoose from "mongoose"


const skillsSchema = new mongoose.Schema({
    skillType:{type:String,enum:["Technical","Non-Technical"],require:true,trim:true},
    skill:{type:String,required:true,trim:true},
    
},
{timestamps:true})
skillsSchema.index({ skillType: 1, skill: 1 }, { unique: true });
const skillsModel = mongoose.model("skills",skillsSchema);

export default skillsModel;