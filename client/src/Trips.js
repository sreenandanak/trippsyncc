import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Trips() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token");
  const userEmail = localStorage.getItem("userEmail") || "User";

  const [trips, setTrips] = useState([]);
  const [bookingTrip, setBookingTrip] = useState(null);
  const [selectedPickup, setSelectedPickup] = useState("");
  const [selectedSeat, setSelectedSeat] = useState(null);

  // ✅ SEARCH STATES
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");

  useEffect(() => {
    fetchRides();
  }, []);

  const fetchRides = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/rides");
      setTrips(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/rides");

      const filtered = res.data.filter((trip) => {
        const fromMatch =
          trip.from.toLowerCase().includes(searchFrom.toLowerCase()) ||
          (trip.pickupPoints || []).some((p) =>
            p.toLowerCase().includes(searchFrom.toLowerCase())
          );

        const toMatch = trip.to
          .toLowerCase()
          .includes(searchTo.toLowerCase());

        return fromMatch && toMatch;
      });

      setTrips(filtered);
    } catch (err) {
      console.error(err);
    }
  };

  const handleBook = (trip) => {
    if (!isLoggedIn) {
      alert("Please login to book seat");
      navigate("/login");
      return;
    }
    setBookingTrip(trip);
    setSelectedSeat(null);
  };

  const handleSeatClick = (seatNumber) => {
    setSelectedSeat(seatNumber);
  };

  const confirmBooking = async () => {
    if (!selectedPickup) {
      alert("Please select pickup point");
      return;
    }

    if (!selectedSeat) {
      alert("Please select a seat");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/rides/book", {
        rideId: bookingTrip._id,
        user: userEmail,
        pickupPoint: selectedPickup,
        seats: 1,
        seatNumber: selectedSeat,
      });

      alert("Booking successful 🎉");

      const updatedTrips = trips.map((trip) => {
        if (trip._id === bookingTrip._id) {
          return {
            ...trip,
            seatsAvailable: trip.seatsAvailable - 1,
            seats: trip.seats.map((s) =>
              s.number === selectedSeat ? { ...s, status: "booked" } : s
            ),
          };
        }
        return trip;
      });

      setTrips(updatedTrips);

      setBookingTrip(null);
      setSelectedPickup("");
      setSelectedSeat(null);
    } catch (err) {
      alert("Booking failed");
    }
  };

  return (
    <div style={page}>
      <div style={overlay}>

        {/* CREATE BUTTON */}
        {isLoggedIn && (
          <button
            style={createTripBtn}
            onClick={() => navigate("/create-trip")}
          >
            + Create Trip
          </button>
        )}

        {/* SEARCH */}
        <div style={{ marginBottom: "20px" }}>
          <input
            placeholder="From"
            value={searchFrom}
            onChange={(e) => setSearchFrom(e.target.value)}
            style={inputModern}
          />

          <input
            placeholder="To"
            value={searchTo}
            onChange={(e) => setSearchTo(e.target.value)}
            style={inputModern}
          />

          <button onClick={handleSearch} style={createTripBtn}>
            Search
          </button>

          <button onClick={fetchRides} style={cancelBtn}>
            Reset
          </button>
        </div>

        {/* TRIPS */}
        <div style={grid}>
          {trips.map((t) => (
            <div key={t._id} style={card}>
              <h3>{t.from} → {t.to}</h3>
              <p>💺 Seats: {t.seatsAvailable}</p>
              <p>💰 ₹{t.price}</p>

              <button
                style={{
                  ...bookBtn,
                  background: t.seatsAvailable === 0 ? "#444" : "#ff9800",
                }}
                disabled={t.seatsAvailable === 0}
                onClick={() => handleBook(t)}
              >
                {t.seatsAvailable === 0 ? "Fully Booked" : "Book Seat"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING POPUP */}
      {bookingTrip && (
        <div style={bookingOverlay}>
          <div style={bookingCard}>
            <h2 style={{ color: "#ffcc00" }}>Book Your Seat 🚗</h2>

            <p>
              🚗 {bookingTrip.vehicle?.type || "N/A"} |{" "}
              {bookingTrip.vehicle?.number || "N/A"}
            </p>
            <p>👤 {bookingTrip.driver}</p>
            <p>
              ❄ {bookingTrip.vehicle?.ac ? "AC" : "Non-AC"} | 🎵{" "}
              {bookingTrip.vehicle?.music ? "Music" : "No Music"} | 🧳{" "}
              {bookingTrip.vehicle?.luggage || 0} Bags
            </p>

            <p>{bookingTrip.from} → {bookingTrip.to}</p>

            {/* SEATS */}
            <h3 style={{ color: "#ffcc00" }}>Select Seat</h3>

            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button style={seatBooked}>Driver</button>

              {[1, 2, 3, 4].map((num) => {
                const isBooked =
                  bookingTrip.seats?.find((s) => s.number === num)?.status === "booked";

                return (
                  <button
                    key={num}
                    style={
                      isBooked
                        ? seatBooked
                        : selectedSeat === num
                        ? seatSelected
                        : seatAvailable
                    }
                    disabled={isBooked}
                    onClick={() => handleSeatClick(num)}
                  >
                    {num}
                  </button>
                );
              })}
            </div>

            <p>Selected Seat: {selectedSeat || "None"}</p>

            {/* PICKUP */}
            <select
              value={selectedPickup}
              onChange={(e) => setSelectedPickup(e.target.value)}
              style={inputModern}
            >
              <option value="">Select Pickup Point</option>
              <option value={bookingTrip.from}>{bookingTrip.from}</option>
              {(bookingTrip.pickupPoints || []).map((p, i) => (
                <option key={i} value={p}>{p}</option>
              ))}
            </select>

            <button onClick={confirmBooking} style={createTripBtn}>
              Confirm Booking
            </button>

            <button onClick={() => setBookingTrip(null)} style={cancelBtn}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* STYLES */
const page = { background: "#121212", minHeight: "100vh" };
const overlay = { padding: "30px", color: "white" };
const grid = { display: "grid", gap: "15px" };
const card = { background: "#1e1e1e", padding: "15px" };
const bookBtn = { marginTop: "10px" };
const inputModern = { margin: "5px", padding: "10px" };
const cancelBtn = { marginTop: "5px", background: "red", color: "white" };
const createTripBtn = {
  marginTop: "10px",
  padding: "10px",
  background: "#ff9800",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const bookingOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const bookingCard = {
  background: "#1e1e1e",
  padding: "30px",
  borderRadius: "20px",
  width: "300px",
  textAlign: "center",
};

const seatAvailable = {
  background: "#2196f3",
  color: "white",
  padding: "10px",
  borderRadius: "8px",
};

const seatSelected = {
  background: "#4caf50",
  color: "white",
  padding: "10px",
  borderRadius: "8px",
};

const seatBooked = {
  background: "#555",
  color: "white",
  padding: "10px",
  borderRadius: "8px",
};