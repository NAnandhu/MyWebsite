import mongoose from "mongoose";

const aboutShema = new mongoose.Schema({
    title:{type:String,require:true,trim:true},
    description:{type:String,require:true,trim:true},
    services:{type:[String],require:true},
    skills:{type:[String],require:true},
    experience:{type:String,require:true,trim:true},
})

const aboutModel = mongoose.model("about",aboutShema)
export default aboutModel;