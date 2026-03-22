const express = require("express");
const router = express.Router();

const {
  createRide,
  getRides,
  bookSeat,
  deleteRide,
  cancelBooking, // ✅ include here
} = require("../controllers/rideController");

// ✅ Create ride
router.post("/create", createRide);

// ✅ Get all rides
router.get("/", getRides);

// ✅ Book seat
router.post("/book", bookSeat);

// ✅ Cancel booking (NEW 🔥)
router.post("/cancel-booking", cancelBooking);

// ✅ Delete ride
router.delete("/:id", deleteRide);

module.exports = router;