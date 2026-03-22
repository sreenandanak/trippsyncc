import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        formData
      );

      alert(res.data.message);

      // Redirect to login after successful signup
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#121212",
        fontFamily: "'Poppins', sans-serif",
        padding: "20px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#1e1e1e",
          padding: "40px",
          borderRadius: "15px",
          maxWidth: "400px",
          width: "100%",
          boxShadow: "0 5px 20px rgba(0,0,0,0.7)",
        }}
      >
        <h2
          style={{
            marginBottom: "25px",
            textAlign: "center",
            color: "#ffffff",
          }}
        >
          Sign Up
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Sign Up
        </button>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#cccccc",
          }}
        >
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "#ffcc00", textDecoration: "none" }}
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

// Input styles
const inputStyle = {
  width: "100%",
  padding: "12px 15px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #333",
  fontSize: "16px",
  backgroundColor: "#2a2a2a",
  color: "#ffffff",
  boxSizing: "border-box",
};

// Button styles
const buttonStyle = {
  width: "100%",
  padding: "12px 0",
  marginTop: "15px",
  borderRadius: "25px",
  border: "none",
  backgroundColor: "#ffcc00",
  color: "#333",
  fontSize: "18px",
  fontWeight: "700",
  cursor: "pointer",
  transition: "transform 0.2s ease",
};