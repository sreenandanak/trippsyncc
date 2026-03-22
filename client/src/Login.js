import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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
        "http://localhost:5000/api/auth/login",
        formData
      );

      // ✅ Store token
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userEmail", res.data.user.email);

      alert("Login successful ✅");

      navigate("/trips"); // redirect after login
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={titleStyle}>Login</h2>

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
          Login
        </button>

        <p style={textStyle}>
          Don't have an account?{" "}
          <Link to="/signup" style={linkStyle}>
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}

/* ================= STYLES ================= */

const containerStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#121212",
  fontFamily: "'Poppins', sans-serif",
};

const formStyle = {
  backgroundColor: "#1e1e1e",
  padding: "40px",
  borderRadius: "15px",
  width: "100%",
  maxWidth: "400px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.7)",
};

const titleStyle = {
  marginBottom: "25px",
  textAlign: "center",
  color: "#fff",
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "1px solid #333",
  backgroundColor: "#2a2a2a",
  color: "#fff",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "25px",
  border: "none",
  backgroundColor: "#ffcc00",
  fontWeight: "700",
  cursor: "pointer",
};

const textStyle = {
  marginTop: "20px",
  textAlign: "center",
  color: "#ccc",
};

const linkStyle = {
  color: "#ffcc00",
  textDecoration: "none",
};