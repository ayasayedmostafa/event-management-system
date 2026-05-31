const Registration = require("../models/Registration");
const Event = require("../models/Event");

exports.registerEvent = async (req, res) => {
    try {
        const { userName, eventId } = req.body;
        if (!userName || !eventId) {
            return res.status(400).json({ message: "Missing required fields: userName, eventId" });
        }

        const event = await Event.findById(eventId);
        if (!event) return res.status(404).json({ message: "Event not found" });

        if (event.availableSeats <= 0) {
            return res.status(400).json({ message: "No seats available" });
        }

        const registration = new Registration({ userName, eventId });
        await registration.save();

        event.availableSeats -= 1;
        await event.save();

        res.status(201).json({ message: "Registered Successfully", registration });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.getRegistrations = async (req, res) => {
    try {
        const registrations = await Registration.find().populate("eventId");
        res.json(registrations);
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.cancelRegistration = async (req, res) => {
    try {
        const registration = await Registration.findById(req.params.id);
        if (!registration) return res.status(404).json({ message: "Registration not found" });

        const event = await Event.findById(registration.eventId);
        if (event) {
            event.availableSeats += 1;
            await event.save();
        }

        await Registration.findByIdAndDelete(req.params.id);
        res.json({ message: "Registration canceled" });
    } catch (err) {
        res.status(500).json({ message: "Server error", error: err.message });
    }
};
