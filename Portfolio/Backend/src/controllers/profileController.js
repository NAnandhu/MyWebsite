import profileModel from '../models/profileModel.js';

export const createProfile = async (req, res) => {
    try {
        console.log("profile controller hit");

        const { name, title, about, skills, profileImage, resume, experience } = req.body;

        // console.log("profile controller hit", name, title, about, skills, profileImage, resume, experience);

        if (!name || !title || !about || !Array.isArray(skills) || skills.length===0 || !profileImage || !resume || !experience) {
            res.status(400).json({ message: "All fields are required" });

        } else {
            const profile = await profileModel.create({
                name, title, about, skills, profileImage, resume, experience
            })
            console.log("profile created successfully", profile);
            res.status(201).json({ message: "Profile created successfully", profile });
        }

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
}
export const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, title, about, skills, profileImage, resume, experience } = req.body;
        if (!name || !title || !about || !Array.isArray(skills) || skills.length===0|| !profileImage || !resume || !experience) {
            res.status(400).json({ message: "All fields are required" });

        }
        const updatedProfile = await profileModel.findByIdAndUpdate(id, {
            name, title, about, skills, profileImage, resume, experience
        }, { new: true })
        if (!updatedProfile) {
            return res.status(404).json({ message: "Profile not found" });
        }
        return res.status(200).json({ message: "Profile updated successfully", profile: updatedProfile });


    } catch (err) {
        console.log(err);
        res.status(500).json({ message: err.message });
    }
}