import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Login() {
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(data));

      if (data.role === "manager") nav("/manager");
      else if (data.role === "admin") nav("/create-team");
      else nav("/employee");
    } catch (err) {
      alert(err?.response?.data?.message || "❌ Login failed");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eff6ff, #ffffff, #fdf2f8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          width: "420px",
          maxWidth: "95%",
          background: "white",
          borderRadius: 22,
          border: "2px solid black",
          boxShadow: "0px 20px 40px rgba(0,0,0,0.15)",
          padding: "28px 26px",
          animation: "fadeUp 0.7s ease",
        }}
      >
        {/* Title */}
        <h2
          style={{
            textAlign: "center",
            marginBottom: 5,
            fontSize: "32px",
            fontWeight: "800",
          }}
        >
          🔐 Login - ATMOS
        </h2>

        <p
          style={{
            textAlign: "center",
            marginTop: 0,
            marginBottom: 25,
            color: "#555",
            fontSize: 14,
          }}
        >
          Welcome back! Please login to continue 🚀
        </p>

        {/* Form */}
        <form onSubmit={loginUser}>
          {/* Email */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>📧 Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "350px",
              padding: "12px 14px",
              marginTop: 6,
              marginBottom: 16,
              borderRadius: 12,
              border: "2px solid #cbd5e1",
              outline: "none",
              fontSize: 14,
              background: "#f8fafc",
              transition: "0.2s",
            }}
            onFocus={(e) => (e.target.style.border = "2px solid #2563eb")}
            onBlur={(e) => (e.target.style.border = "2px solid #cbd5e1")}
          />

          {/* Password */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>🔑 Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "350px",
              padding: "12px 14px",
              marginTop: 6,
              marginBottom: 18,
              borderRadius: 12,
              border: "2px solid #cbd5e1",
              outline: "none",
              fontSize: 14,
              background: "#f8fafc",
              transition: "0.2s",
            }}
            onFocus={(e) => (e.target.style.border = "2px solid #2563eb")}
            onBlur={(e) => (e.target.style.border = "2px solid #cbd5e1")}
          />

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px 14px",
              borderRadius: 14,
              border: "2px solid black",
              background: loading
                ? "#93c5fd"
                : "linear-gradient(135deg, #2563eb, #60a5fa)",
              color: "white",
              fontWeight: "800",
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "0.25s",
              boxShadow: "0px 10px 25px rgba(37,99,235,0.25)",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {loading ? "Logging in..." : "🚀 Login"}
          </button>
        </form>

        {/* Links */}
        <div
          style={{
            marginTop: 18,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 14,
          }}
        >
          <Link
            to="/create-team"
            style={{
              textDecoration: "none",
              fontWeight: "700",
              color: "#2563eb",
            }}
          >
            🏢 Create Team
          </Link>

          <Link
            to="/register"
            style={{
              textDecoration: "none",
              fontWeight: "700",
              color: "#db2777",
            }}
          >
            ✨ Register
          </Link>
        </div>
      </div>

      {/* Animation */}
      <style>
        {`
          @keyframes fadeUp {
            from {opacity: 0; transform: translateY(20px);}
            to {opacity: 1; transform: translateY(0);}
          }
        `}
      </style>
    </div>
  );
}
