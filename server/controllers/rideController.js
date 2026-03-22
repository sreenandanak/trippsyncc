const Ride = require("../models/Ride");

// ✅ CREATE RIDE
exports.createRide = async (req, res) => {
  try {
    const ride = new Ride({
      ...req.body,
      bookings: [],
    });

    await ride.save();

    res.json({ message: "Ride created successfully", ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ GET ALL RIDES
exports.getRides = async (req, res) => {
  try {
    const rides = await Ride.find().sort({ createdAt: -1 });
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ BOOK SEAT (FINAL CLEAN VERSION 🔥)
exports.bookSeat = async (req, res) => {
  try {
    const { rideId, user, pickupPoint, seatNumber } = req.body;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    // ensure bookings array exists
    if (!ride.bookings) {
      ride.bookings = [];
    }

    // ✅ PREVENT DUPLICATE USER BOOKING
    const alreadyBooked = ride.bookings.find(
      (b) => b.user === user
    );

    if (alreadyBooked) {
      return res.status(400).json({
        message: "You already booked this ride",
      });
    }

    // 🔥 FIND SEAT
    const seat = ride.seats.find((s) => s.number === seatNumber);

    if (!seat) {
      return res.status(400).json({ message: "Seat not found" });
    }

    if (seat.status === "booked") {
      return res.status(400).json({ message: "Seat already booked" });
    }

    // ✅ MARK SEAT BOOKED
    seat.status = "booked";

    // ✅ UPDATE AVAILABLE SEATS
    if (ride.seatsAvailable > 0) {
      ride.seatsAvailable -= 1;
    }

    // ✅ SAVE BOOKING
    ride.bookings.push({
      user,
      pickupPoint,
      seats: 1,
      status: "confirmed",
    });

    await ride.save();

    res.json({ message: "Seat booked successfully", ride });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ DELETE RIDE
exports.deleteRide = async (req, res) => {
  try {
    const { id } = req.params;

    const ride = await Ride.findByIdAndDelete(id);

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    res.json({ message: "Ride deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ CANCEL BOOKING
exports.cancelBooking = async (req, res) => {
  try {
    const { rideId, bookingIndex } = req.body;

    const ride = await Ride.findById(rideId);

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    const booking = ride.bookings[bookingIndex];

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // 🔥 OPTIONAL: free seat again (advanced)
    // (skip for now to avoid complexity)

    ride.seatsAvailable += booking.seats;

    ride.bookings.splice(bookingIndex, 1);

    await ride.save();

    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};