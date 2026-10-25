import experienceModel from "../models/experienceModel.js";

export const createExperience = async (req, res) => {
    try {
        const { title, subtitles, domain, description, tools, Date } = req.body

        if (!title || !subtitles || !domain || !description || !Array.isArray(tools) || tools.length===0 || !Date) {
            return res.status(400).js({ message: "All Field Required" });
        }
        else {
            const newExperience = await experienceModel.create({
                title, subtitles, domain, description, tools, Date
            })
            return res.status(200).json({ message: "Create Successfully" })
        }
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }

}

export const updateExperience = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, subtitles, domain, description, tools, Date } = req.body
        if (!title || !subtitles || !domain || !description || !Array.isArray(tools) || tools.length===0 ||  !Date) {
            return res.status(400).json({ message: "All Field Required" });
        }else{
            const updateExperience = await experienceModel.findByIdAndUpdate(id,{
                title,subtitles,domain,description,tools,Date
            },{new:true});
            return res.status(200).json({message:"Updated Successfully",updateExperience})
        }


    } catch (error) {
        return res.status(500).json({ message: error.message });

    }
}