import contactModel from "../models/contactModel.js";

export const createContact = async (req, res) => {

    try {
        console.log("contact controller hit");
        console.log(req.body);
        const { name, email, phone, message } = req.body;

        if (!name || !email || !phone || !message) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newContact = await contactModel.create({
            name,
            email,
            phone,
            message,
        });

        return res.status(201).json({
            message: "Contact created successfully",
            data: newContact,
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};