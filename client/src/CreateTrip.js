import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function CreateTrip() {
  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    from: "",
    to: "",
    date: "",
    time: "",
    seats: 1,
    price: "",
    mode: "",
    notes: "",

    // 🚗 VEHICLE DETAILS
    vehicleNumber: "",
    ac: false,
    music: false,
    luggage: 0,
  });

  const [pickupInput, setPickupInput] = useState("");
  const [pickupPoints, setPickupPoints] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setTrip({
      ...trip,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const addPickupPoint = () => {
    if (pickupInput.trim() !== "") {
      setPickupPoints([...pickupPoints, pickupInput]);
      setPickupInput("");
    }
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/rides/create", {
        from: trip.from,
        to: trip.to,
        date: trip.date,
        time: trip.time,

        price: trip.price,

        // 🚗 VEHICLE OBJECT (CORRECT STRUCTURE)
        vehicle: {
          type: trip.mode,
          number: trip.vehicleNumber,
          ac: trip.ac,
          music: trip.music,
          luggage: trip.luggage,
        },

        totalSeats: trip.seats,
        seatsAvailable: trip.seats,

        pickupPoints: pickupPoints,
        driver: localStorage.getItem("userEmail"),
      });

      alert("Trip Created Successfully 🚀");
      navigate("/trips");
    } catch (err) {
      console.log(err);
      alert("Error creating trip");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#121212",
        color: "white",
        minHeight: "100vh",
      }}
    >
      <h2>Create Trip 🚗</h2>

      <button onClick={() => navigate("/")}>⬅ Back</button>

      <br /><br />

      {/* FROM */}
      <input
        name="from"
        placeholder="From location"
        value={trip.from}
        onChange={handleChange}
      /><br /><br />

      {/* TO */}
      <input
        name="to"
        placeholder="To location"
        value={trip.to}
        onChange={handleChange}
      /><br /><br />

      {/* PICKUP POINTS */}
      <h3>Pickup Points</h3>

      <input
        placeholder="Enter pickup point"
        value={pickupInput}
        onChange={(e) => setPickupInput(e.target.value)}
      />

      <button onClick={addPickupPoint}>Add</button>

      <ul>
        {pickupPoints.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>

      <br />

      {/* DATE */}
      <input
        type="date"
        name="date"
        value={trip.date}
        onChange={handleChange}
      /><br /><br />

      {/* TIME */}
      <input
        type="time"
        name="time"
        value={trip.time}
        onChange={handleChange}
      /><br /><br />

      {/* SEATS */}
      <input
        type="number"
        name="seats"
        placeholder="Seats"
        value={trip.seats}
        onChange={handleChange}
      /><br /><br />

      {/* PRICE */}
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={trip.price}
        onChange={handleChange}
      /><br /><br />

      {/* MODE */}
      <select name="mode" value={trip.mode} onChange={handleChange}>
        <option value="">Select Mode</option>
        <option value="Auto">Auto</option>
        <option value="Cab">Cab</option>
        <option value="Car">Car</option>
      </select><br /><br />

      {/* 🚗 VEHICLE DETAILS */}

      {/* VEHICLE NUMBER */}
      <input
        type="text"
        name="vehicleNumber"
        placeholder="Vehicle Number (KL-07 AB 1234)"
        value={trip.vehicleNumber}
        onChange={handleChange}
      /><br /><br />

      {/* AC */}
      <label>
        <input
          type="checkbox"
          name="ac"
          checked={trip.ac}
          onChange={handleChange}
        />
        AC Available
      </label><br /><br />

      {/* MUSIC */}
      <label>
        <input
          type="checkbox"
          name="music"
          checked={trip.music}
          onChange={handleChange}
        />
        Music Allowed
      </label><br /><br />

      {/* LUGGAGE */}
      <input
        type="number"
        name="luggage"
        placeholder="Luggage (No. of bags)"
        value={trip.luggage}
        onChange={handleChange}
      /><br /><br />

      {/* NOTES */}
      <textarea
        name="notes"
        placeholder="Additional notes"
        value={trip.notes}
        onChange={handleChange}
      /><br /><br />

      <button onClick={handleSubmit}>
        Create Trip
      </button>
    </div>
  );
}