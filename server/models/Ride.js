const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema(
  {
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    driver: String,

    from: String,
    to: String,

    // ✅ PICKUP POINTS
    pickupPoints: [
      {
        type: String,
      },
    ],

    date: String,
    time: String,

    // 🚗 UPDATED VEHICLE DETAILS (IMPORTANT CHANGE)
    vehicle: {
      type: {
        type: String, // Sedan, SUV, Hatchback
      },
      number: String, // KL-07 AB 1234
      ac: {
        type: Boolean,
        default: false,
      },
      music: {
        type: Boolean,
        default: false,
      },
      luggage: {
        type: Number,
        default: 0,
      },
    },

    // 💺 SEAT SYSTEM (FOR UI SELECTION)
    seats: [
      {
        number: Number,
        status: {
          type: String,
          default: "available", // available, booked
        },
        type: {
          type: String, // front / normal
          default: "normal",
        },
      },
    ],

    // ✅ KEEP YOUR OLD FIELDS (IMPORTANT FOR COMPATIBILITY)
    seatsAvailable: Number,
    totalSeats: Number,

    price: Number,
    rating: Number,

    // ✅ BOOKINGS (NO CHANGE)
    bookings: [
      {
        user: String,
        pickupPoint: String,
        seats: Number,
        status: {
          type: String,
          default: "confirmed",
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ride", rideSchema);