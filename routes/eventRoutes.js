const express = require("express");

const router = express.Router();

const {
    getAllEvents,
    getSingleEvent,
    createEvent,
    deleteEvent
} = require("../controllers/eventController");

router.get("/", getAllEvents);

router.get("/:id", getSingleEvent);

router.post("/", createEvent);

router.delete("/:id", deleteEvent);

module.exports = router;