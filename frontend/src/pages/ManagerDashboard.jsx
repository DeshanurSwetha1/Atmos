import React, { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../services/socket";

import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ManagerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [summary, setSummary] = useState({ light: 0, good: 0, heavy: 0 });
  const [kudos, setKudos] = useState([]);
  const [questions, setQuestions] = useState([]);

  const load = async () => {
    try {
      const s = await API.get("/pulse/summary");
      console.log("Pulse summary data:", s.data);
      setSummary(s.data);

      const k = await API.get("/kudos/feed");
      setKudos(k.data);

      const q = await API.get("/questions/live");
      setQuestions(q.data);
    } catch (err) {
      console.log("❌ Manager load error:", err?.response?.data || err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (!user?.teamId) return;

    socket.emit("join_team", user.teamId);
    console.log("✅ Manager joining room:", user.teamId);

    socket.on("pulse_updated", () => load());

    socket.on("new_kudos", (data) => {
      console.log("✅ Manager received new_kudos:", data);

      if (String(data?.teamId) === String(user?.teamId)) {
        setKudos((prev) => [data, ...prev]);
      }
    });

    socket.on("new_question", () => load());
    socket.on("upvote_updated", () => load());

    return () => {
      socket.off("pulse_updated");
      socket.off("new_kudos");
      socket.off("new_question");
      socket.off("upvote_updated");
    };
  }, []);

  const chartData = {
    labels: ["Light", "Good", "Heavy"],
    datasets: [
      {
        data: [summary.light, summary.good, summary.heavy],
        backgroundColor: ["#4ade80", "#60a5fa", "#f87171"],
        borderWidth: 1,
      },
    ],
  };

  const styles = `
    @keyframes fadeUp {
      0% { opacity: 0; transform: translateY(25px); }
      100% { opacity: 1; transform: translateY(0); }
    }

    @keyframes popIn {
      0% { transform: scale(0.85); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
  `;

  return (
    <div
      style={{
        padding: "30px",
        minHeight: "100vh",
        background: "linear-gradient(to right, #f8fafc, #eef2ff)",
        fontFamily: "Arial, sans-serif",
        animation: "fadeUp 0.6s ease",
      }}
    >
      <style>{styles}</style>

      {/* ✅ MAIN TITLE */}
      <h2
        style={{
          textAlign: "center",
          fontSize: "36px",
          fontWeight: "800",
          marginBottom: 30,
          letterSpacing: "1px",
          color: "#111827",
        }}
      >
        👑 Manager Dashboard
      </h2>

      {/* ✅ PULSE SUMMARY CARD */}
      <div
        style={{
          background: "white",
          padding: "22px",
          borderRadius: "18px",
          border: "2px solid black",
          boxShadow: "0px 10px 25px rgba(0,0,0,0.12)",
          margin: "0 auto",
          width: "950px",
          maxWidth: "95%",
          animation: "popIn 0.7s ease",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            fontSize: "22px",
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          📊 Pulse Summary (Live)
        </h3>

        {/* ✅ Center Pie Chart */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            marginTop: 10,
          }}
        >
          <div style={{ width: 380 }}>
            <Pie data={chartData} />
          </div>
        </div>

        {/* ✅ Pulse Count Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "15px",
            flexWrap: "wrap",
            marginTop: 18,
          }}
        >
          <span
            style={{
              padding: "8px 14px",
              borderRadius: "999px",
              border: "2px solid black",
              background: "#dcfce7",
              fontWeight: "700",
            }}
          >
            🌿 Light: {summary.light}
          </span>

          <span
            style={{
              padding: "8px 14px",
              borderRadius: "999px",
              border: "2px solid black",
              background: "#dbeafe",
              fontWeight: "700",
            }}
          >
            😄 Good: {summary.good}
          </span>

          <span
            style={{
              padding: "8px 14px",
              borderRadius: "999px",
              border: "2px solid black",
              background: "#fee2e2",
              fontWeight: "700",
            }}
          >
            ⚡ Heavy: {summary.heavy}
          </span>
        </div>
      </div>

      {/* ✅ KUDOS SECTION */}
      <h3
        style={{
          textAlign: "center",
          marginTop: 35,
          marginBottom: 15,
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        💙 Live Kudos Feed
      </h3>

      <div
        style={{
          background: "white",
          border: "2px solid #dbeafe",
          borderRadius: 18,
          padding: 18,
          width: "950px",
          maxWidth: "95%",
          margin: "0 auto",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.08)",
          animation: "fadeUp 0.8s ease",
        }}
      >
        {kudos.length === 0 ? (
          <p style={{ textAlign: "center", color: "gray", padding: 20 }}>
            😴 No kudos yet...
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {kudos.map((k, index) => (
              <div
                key={k._id || index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 15px",
                  borderRadius: 14,
                  border: "1px solid #bfdbfe",
                  background: "#eff6ff",
                  transition: "0.3s",
                  cursor: "pointer",
                  animation: `fadeUp 0.4s ease ${index * 0.05}s both`,
                  transition: "0.3s",

                }}
                
               onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}

              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: "20px" }}>💙</span>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#1e3a8a",
                    }}
                  >
                    {k.message || "No message"}
                  </p>
                </div>

                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    padding: "6px 10px",
                    borderRadius: 999,
                    background: "#2563eb",
                    color: "white",
                  }}
                >
                  #{index + 1}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Q&A SECTION */}
      <h3
        style={{
          textAlign: "center",
          marginTop: 35,
          marginBottom: 15,
          fontSize: "22px",
          fontWeight: "bold",
        }}
      >
        ❓ Live Q&A (Sorted by Upvotes)
      </h3>

      <div
        style={{
          background: "white",
          border: "2px solid #fde68a",
          borderRadius: 18,
          padding: 18,
          width: "950px",
          maxWidth: "95%",
          margin: "0 auto",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.08)",
          marginBottom: 40,
          animation: "fadeUp 0.9s ease",
        }}
      >
        {questions.length === 0 ? (
          <p style={{ textAlign: "center", color: "gray", padding: 20 }}>
            😴 No questions yet...
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {questions
              .slice()
              .sort((a, b) => b.upvotes.length - a.upvotes.length)
              .map((q, index) => (
                <div
                  key={q._id || index}
                  style={{
                    padding: "15px 18px",
                    borderRadius: 16,
                    border: "1px solid #fbbf24",
                    background: "#fff7ed",
                    transition: "0.3s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.02)";
                    e.currentTarget.style.boxShadow =
                      "0px 6px 12px rgba(0,0,0,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      fontWeight: "700",
                      color: "#7c2d12",
                    }}
                  >
                    ❓ {q.message}
                  </p>

                  <p
                    style={{
                      marginTop: 8,
                      marginBottom: 0,
                      fontSize: "14px",
                      fontWeight: "bold",
                      color: "#92400e",
                    }}
                  >
                    👍 Upvotes: {q.upvotes.length}
                  </p>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
