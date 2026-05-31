const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
    title: String,
    description: String,
    date: String,
    location: String,
    availableSeats: Number,
    totalSeats: Number
});

module.exports = mongoose.model("Event", eventSchema);