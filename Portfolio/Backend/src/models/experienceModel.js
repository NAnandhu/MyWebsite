import mongoose from "mongoose"

const experienceSchema = new mongoose.Schema({
    title: { type: String, require: true, trim: true },
    subtitles: { type: String, require: true, trim: true },
    domain: { type: String, require: true, trim: true },
    description: { type: String, require: true, trim: true },
    tools:{type:[String],require: true, trim: true },
    Date:{type:Date,require: true, trim: true }
})

const experienceModel = mongoose.model('experience',experienceSchema);

export default experienceModel;
