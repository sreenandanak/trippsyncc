import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreateTrip from "./CreateTrip";
import Navbar from "./Navbar";
import Home from "./Home";
import Trips from "./Trips";
import Login from "./Login";
import Signup from "./Signup";
import SeatBooking from "./SeatBooking"; // 👈 ADD THIS

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/create-trip" element={<CreateTrip />} />

        {/* ================ WITH NAVBAR ================= */}

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/trips"
          element={
            <>
              <Navbar />
              <Trips />
            </>
          }
        />

        <Route
          path="/seat-booking"
          element={
            <>
              <Navbar />
              <SeatBooking />
            </>
          }
        />

        {/* ================= WITHOUT NAVBAR ================= */}

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
