import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Register() {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [teamId, setTeamId] = useState("");
  const [loading, setLoading] = useState(false);

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await API.post("/auth/register", {
        name,
        email,
        password,
        role,
        teamId: teamId || null,
      });

      localStorage.setItem("user", JSON.stringify(data));

      if (data.role === "manager") nav("/manager");
      else nav("/employee");
    } catch (err) {
      alert(err?.response?.data?.message || "❌ Register failed");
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
          width: "440px",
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
          ✨ Register - ATMOS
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
          Create your account and join your team 🚀
        </p>

        {/* Form */}
        <form onSubmit={registerUser}>
          {/* Name */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>👤 Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.border = "2px solid #2563eb")}
            onBlur={(e) => (e.target.style.border = "2px solid #cbd5e1")}
          />

          {/* Email */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>📧 Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.border = "2px solid #2563eb")}
            onBlur={(e) => (e.target.style.border = "2px solid #cbd5e1")}
          />

          {/* Password */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>🔑 Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.border = "2px solid #2563eb")}
            onBlur={(e) => (e.target.style.border = "2px solid #cbd5e1")}
          />

          {/* Role */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>🎭 Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              width: "100%",
              padding: "12px 14px",
              marginTop: 6,
              marginBottom: 16,
              borderRadius: 12,
              border: "2px solid #cbd5e1",
              outline: "none",
              fontSize: 14,
              background: "#f8fafc",
              cursor: "pointer",
            }}
            onFocus={(e) => (e.target.style.border = "2px solid #2563eb")}
            onBlur={(e) => (e.target.style.border = "2px solid #cbd5e1")}
          >
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>

          {/* Team ID */}
          <label style={{ fontWeight: "600", fontSize: 14 }}>
            🏢 Team ID (optional)
          </label>
          <input
            type="text"
            placeholder="Paste Team ID if you have"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            style={inputStyle}
            onFocus={(e) => (e.target.style.border = "2px solid #db2777")}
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
                ? "#f9a8d4"
                : "linear-gradient(135deg, #db2777, #fb7185)",
              color: "white",
              fontWeight: "800",
              fontSize: 16,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "0.25s",
              boxShadow: "0px 10px 25px rgba(219,39,119,0.25)",
              marginTop: 5,
            }}
            onMouseEnter={(e) => {
              if (!loading) e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            {loading ? "Registering..." : "✅ Register"}
          </button>
        </form>

        {/* Links */}
        <div
          style={{
            marginTop: 18,
            display: "flex",
            justifyContent: "center",
            gap: 10,
            fontSize: 14,
          }}
        >
          <span style={{ color: "#555" }}>Already have account?</span>
          <Link
            to="/"
            style={{
              textDecoration: "none",
              fontWeight: "800",
              color: "#2563eb",
            }}
          >
            🔐 Login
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

const inputStyle = {
  width: "100%",
  padding: "12px 10px",
  marginTop: 6,
  marginBottom: 16,
  borderRadius: 12,
  border: "2px solid #cbd5e1",
  outline: "none",
  fontSize: 14,
  background: "#f8fafc",
  transition: "0.2s",
};
