import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    title:{type:String,require:true,trim:true},
    description:{type:String,require:true,trim:true},
    projectImage:{type:String,require:true,trim:true}, 
    techstack:{type:[String],require:true}
})

const projectModel =mongoose.model("project",projectSchema);

export default projectModel;
