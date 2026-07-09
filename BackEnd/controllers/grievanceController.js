const Grievance = require("../models/Grievance");

// Create a grievance
const createGrievance = async (req, res) => {
    try {
        const grievance = await Grievance.create(req.body);
        res.status(201).json(grievance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all grievances
const getGrievances = async (req, res) => {
    try {
        const grievances = await Grievance.find();
        res.status(200).json(grievances);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update grievance status
const updateGrievance = async (req, res) => {
    try {
        const grievance = await Grievance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(grievance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete grievance
const deleteGrievance = async (req, res) => {
    try {
        await Grievance.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "Grievance deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createGrievance,
    getGrievances,
    updateGrievance,
    deleteGrievance,
};