import mongoose from 'mongoose';

const profileSchema =new mongoose.Schema({
   
    name:{type:String,required:true,trim:true},
    title:{type:String,required:true,trim:true},
    about:{type:String,required:true,trim:true},
    skills:{type:[String],required:true},
    profileImage:{type:String,required:true,trim:true},
    resume:{type:String,required:true,trim:true},
    experience:{type:String,required:true,trim:true}
})

const profileModel = mongoose.model("profile",profileSchema)
export default profileModel;