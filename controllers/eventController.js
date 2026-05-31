const Event = require("../models/Event");
const Registration = require("../models/Registration");

exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.getSingleEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Event not found" });
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.createEvent = async (req, res) => {
    try {
        const { title, description, date, location, availableSeats } = req.body;
        if (!title || !date || !location || availableSeats === undefined) {
            return res.status(400).json({ message: "Missing required fields: title, date, location, availableSeats" });
        }
        const newEvent = new Event({ title, description, date, location, availableSeats, totalSeats: availableSeats });
        await newEvent.save();
        res.status(201).json(newEvent);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Event not found" });
        await Registration.deleteMany({ eventId: req.params.id });
        await Event.findByIdAndDelete(req.params.id);
        res.json({ message: "Event deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};
