import aboutModel from "../models/aboutModel.js";
import About from "../models/aboutModel.js";
export const createAbout = async (req, res) => {
    try {

        const { title, description, services, skills, experience } = req.body;

        console.log(title, description, services, skills, experience);

        if (!title || !description || !Array.isArray(services) || services.length===0 || !Array.isArray(skills) || skills.length===0 || !experience) {
            return res.status(400).json({ message: "All Field Required" });
        } else {
            const newAbout = await About.create({
                title, description, services, skills, experience
            })
            console.log("Create Successfully")
            res.status(200).json({ message: "Create successfully", newAbout })
        }

    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const updateAbout = async (req, res) => {
    try {
        const { id } = req.params

        const { title, description, services, skills, experience } = req.body

        if (!title || !description || !Array.isArray(services) || services.length===0 || !Array.isArray(skills) || skills.length===0 || !experience) {
            return res.status(400).json({ message: "All Field Required" });
        } else {
            const updateAbout = await aboutModel.findByIdAndUpdate(id,{
                title, description, services, skills, experience
            },{new:true})
            console.log("Data Update Successfully");

            return res.status(200).json({ message: "Data Update Successfully",updateAbout })
        }


    } catch (error) {
        return res.status(500).json({ message: error.message })

    }
}