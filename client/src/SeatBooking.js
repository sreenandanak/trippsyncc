import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function SeatBooking() {
  const navigate = useNavigate();
  const location = useLocation();

  const [trip, setTrip] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState(null);

  // LOAD TRIP
  useEffect(() => {
    if (!location.state || !location.state.trip) {
      navigate("/trips");
    } else {
      setTrip(location.state.trip);
    }
  }, [location.state, navigate]);

  if (!trip) return null;

  const TOTAL_SEATS = trip.totalSeats || trip.seatsAvailable;

  // ✅ CONFIRM BOOKING (CONNECTED TO BACKEND)
  const confirmBooking = async () => {
    if (trip.seatsAvailable <= 0) {
      alert("No seats available ❌");
      return;
    }

    if (!selectedSeat) {
      alert("Please select a seat");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/rides/book", {
        rideId: trip._id,
      });

      alert(`Seat ${selectedSeat} booked successfully ✅`);

      navigate("/trips");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div style={page}>
      <h2 style={{ color: "#ffcc00" }}>Seat Booking</h2>

      {/* TRIP INFO */}
      <div style={infoCard}>
        <p><b>From:</b> {trip.from}</p>
        <p><b>To:</b> {trip.to}</p>
        <p><b>Vehicle:</b> {trip.vehicle || "Car"}</p>
        <p><b>Price:</b> ₹{trip.price}</p>
        <p>
          <b>Available Seats:</b> {trip.seatsAvailable} / {TOTAL_SEATS}
        </p>
      </div>

      {/* FRONT */}
      <div style={screen}>FRONT</div>

      {/* SEATS */}
      <div
        style={{
          ...seatGrid,
          gridTemplateColumns:
            TOTAL_SEATS <= 4
              ? "repeat(2, 60px)"
              : TOTAL_SEATS <= 6
              ? "repeat(3, 60px)"
              : "repeat(4, 60px)",
        }}
      >
        {Array.from({ length: TOTAL_SEATS }).map((_, i) => {
          const seatNo = i + 1;
          const isSelected = seatNo === selectedSeat;

          return (
            <div
              key={seatNo}
              style={{
                ...seat,
                background: isSelected ? "#4caf50" : "#ffcc00",
                color: "#000",
                cursor: "pointer",
              }}
              onClick={() => setSelectedSeat(seatNo)}
            >
              {seatNo}
            </div>
          );
        })}
      </div>

      {/* CONFIRM BUTTON */}
      <button
        style={{
          ...confirmBtn,
          background: trip.seatsAvailable === 0 ? "#444" : "#ffcc00",
        }}
        disabled={trip.seatsAvailable === 0}
        onClick={confirmBooking}
      >
        {trip.seatsAvailable === 0 ? "Fully Booked" : "Confirm Booking"}
      </button>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "#121212",
  color: "white",
  padding: "100px 20px",
  textAlign: "center",
  fontFamily: "Poppins, sans-serif",
};

const infoCard = {
  background: "#1e1e1e",
  padding: "20px",
  borderRadius: "15px",
  marginBottom: "20px",
};

const screen = {
  background: "#333",
  padding: "10px",
  margin: "20px auto",
  width: "200px",
  borderRadius: "10px",
};

const seatGrid = {
  display: "grid",
  gap: "15px",
  justifyContent: "center",
  margin: "30px 0",
};

const seat = {
  width: "60px",
  height: "60px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "700",
};

const confirmBtn = {
  padding: "12px 30px",
  border: "none",
  borderRadius: "25px",
  fontWeight: "700",
  cursor: "pointer",
};