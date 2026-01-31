import React, { useEffect, useState } from "react";
import API from "../services/api";
import socket from "../services/socket";

export default function EmployeeDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [kudos, setKudos] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [kudosMsg, setKudosMsg] = useState("");
  const [questionMsg, setQuestionMsg] = useState("");
  

  useEffect(() => {
    if (!user?.teamId) return;

    socket.emit("join_team", user.teamId);
    console.log("Employee joining room:", user.teamId);

    socket.on("pulse_updated", () => load());
socket.on("new_kudos", () => load());
socket.on("new_question", () => load());
socket.on("upvote_updated", () => load());

console.log("EMP USER:", user);
console.log("EMP TOKEN:", user?.token);
console.log("EMP TEAM:", user?.teamId);


    return () => {
      socket.off("new_kudos");
      socket.off("new_question");
      socket.off("upvote_updated");
    };
  }, []);

  const loadData = async () => {
    const k = await API.get("/kudos/feed");
    setKudos(k.data);

    const q = await API.get("/questions/live");
    setQuestions(q.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const submitPulse = async (mood) => {
    await API.post("/pulse/submit", { mood });
    alert("✅ Pulse submitted anonymously!");
  };

  // const sendKudos = async () => {
  //   await API.post("/kudos/send", { message: kudosMsg });
  //   setKudosMsg("");
  // };
  const sendKudos = async () => {
  try {
    await API.post("/kudos/send", { message: kudosMsg });
    console.log("✅ Kudos sent request success");
    setKudosMsg("");
    alert("✅ Kudos sent!");
  } catch (err) {
    console.log("KUDOS ERROR FULL:", err);
  console.log("KUDOS ERROR RESPONSE:", err?.response?.data);

  alert(JSON.stringify(err?.response?.data || "Kudos failed"));
  }
};


  // const askQuestion = async () => {
  //   await API.post("/questions/ask", { message: questionMsg });
  //   setQuestionMsg("");
  // };
  const askQuestion = async () => {
  try {
    await API.post("/questions/ask", { message: questionMsg });
    setQuestionMsg("");
    alert("✅ Question asked!");
  } catch (err) {
    alert(err?.response?.data?.message || "❌ Question failed");
    console.log(err);
  }
};


  const upvote = async (id) => {
    await API.post(`/questions/upvote/${id}`);
  };

  return (
    // <div style={{ padding: 20 }}>
    <div
  style={{
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(to right, #f8fafc, #eef2ff)",
    minHeight: "100vh",
  }}
>

      {/* <h2>Employee Dashboard</h2> */}

      <h2
  style={{
    textAlign: "center",
    fontSize: "34px",
    fontWeight: "bold",
    marginBottom: "25px",
    color: "#111827",
    letterSpacing: "1px",
  }}
>
  👨‍💻 Employee Dashboard
</h2>

      <div style={{
    backgroundColor: "white",
    padding: "22px",
    borderRadius: "16px",
    boxShadow: "0px 6px 18px rgba(0,0,0,0.12)",
    marginBottom: "25px",
    border:"2px solid grey",
  }}
>
  <h3
    style={{
      textAlign: "center",
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "15px",
      color: "#1f2937",
    }}
  >
    ✅ Pulse Check
  </h3>

  <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
    <button
      onClick={() => submitPulse("light")}
      style={{
        padding: "10px 20px",
        borderRadius: "10px",
        border: "2px solid black",
        backgroundColor: "#22c55e",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
    >
      🌿 Light
    </button>

    <button
      onClick={() => submitPulse("good")}
      style={{
        padding: "10px 20px",
        borderRadius: "10px",
        border: "2px solid black",
        backgroundColor: "#3b82f6",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
    >
      😄 Good
    </button>

    <button
      onClick={() => submitPulse("heavy")}
      style={{
        padding: "10px 20px",
        borderRadius: "10px",
        border: "2px solid black",
        backgroundColor: "#ef4444",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
    >
      ⚡ Heavy
    </button>
  </div>
</div>





      <h3
  style={{
    textAlign: "center",
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "10px",
    color: "#1f2937",
    justifyContent: "center",
    margin: "0 auto",
  }}
>
  💌 Send Kudos
</h3>
<div style={{ display: "flex", justifyContent: "center", marginBottom: "25px" }}>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "15px",
      padding: "18px",
      backgroundColor: "#f1f5ff",
      border: "2px solid grey",
      borderRadius: "15px",
      width: "1200px",
      boxShadow: "0px 5px 12px rgba(0,0,0,0.15)",
    }}
  >
    <input
      value={kudosMsg}
      onChange={(e) => setKudosMsg(e.target.value)}
      placeholder="💙 Write kudos..."
      style={{
        padding: "12px 15px",
        width: "800px",
        borderRadius: "10px",
        border: "2px solid black",
        outline: "none",
        backgroundColor: "#e0f2fe",
        fontSize: "14px",
      }}
    />

    <button
      onClick={sendKudos}
      style={{
        padding: "12px 20px",
        borderRadius: "10px",
        border: "2px solid black",
        backgroundColor: "#2563eb",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        fontSize: "14px",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
    >
      🚀 Send
    </button>
  </div>
</div>

    <h3 style={{
  marginTop: 30,
  marginBottom: 15,
  fontSize: "22px",
  fontWeight: "bold",
  textAlign: "center",
  
}}>
  💙 Live Kudos Feed
</h3>

<div style={{
  background: "white",
  border: "2px solid #dbeafe",
  borderRadius: 18,
  padding: 18,
  width: "700px",
  maxWidth: "90%",
  margin: "0 auto",
  boxShadow: "0px 8px 20px rgba(0,0,0,0.08)",
}}>
  {kudos.length === 0 ? (
    <p style={{
      textAlign: "center",
      fontSize: "16px",
      color: "gray",
      padding: 20
    }}>
      😴 No kudos yet... Be the first one to appreciate someone!
    </p>
  ) : (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 12
    }}>
      {kudos.map((k, index) => (
        <div
          key={k._id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 15px",
            borderRadius: 14,
            border: "1px solid #bfdbfe",
            background: "#eff6ff",
            transition: "0.3s",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.boxShadow = "0px 6px 12px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: "20px" }}>💙</span>

            <p style={{
              margin: 0,
              fontSize: "16px",
              fontWeight: "600",
              color: "#1e3a8a"
            }}>
              {k.message}
            </p>
          </div>

          <span style={{
            fontSize: "12px",
            fontWeight: "bold",
            padding: "6px 10px",
            borderRadius: 999,
            background: "#2563eb",
            color: "white"
          }}>
            #{index + 1}
          </span>
        </div>
      ))}
    </div>
  )}
</div>



      <hr />
     <h3 style={{ textAlign: "center", marginTop: "30px", fontSize: "22px" }}>
  🕵️‍♀️ Anonymous Q&A
</h3>

<div style={{ display: "flex", justifyContent: "center", marginBottom: "25px" }}>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "15px",
      padding: "18px",
      backgroundColor: "#fff7ed",
      border: "2px solid grey",
      borderRadius: "15px",
      width: "1200px",
      boxShadow: "0px 5px 12px rgba(0,0,0,0.15)",
    }}
  >
    <input
      value={questionMsg}
      onChange={(e) => setQuestionMsg(e.target.value)}
      placeholder="❓ Ask anonymously..."
      style={{
        padding: "12px 15px",
        width: "800px",
        borderRadius: "10px",
        border: "2px solid black",
        outline: "none",
        backgroundColor: "#ffedd5",
        fontSize: "14px",
      }}
    />

    <button
      onClick={askQuestion}
      style={{
        padding: "12px 20px",
        borderRadius: "10px",
        border: "2px solid black",
        backgroundColor: "#f97316",
        color: "white",
        fontWeight: "bold",
        cursor: "pointer",
        fontSize: "14px",
        transition: "0.3s",
      }}
      onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
      onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
    >
      📨 Ask
    </button>
  </div>
</div>


      <h3 style={{
  marginTop: 35,
  marginBottom: 15,
  fontSize: "22px",
  fontWeight: "bold",
  textAlign: "center"
}}>
  ❓ Live Anonymous Q&A Feed
</h3>

<div style={{
  background: "white",
  border: "2px solid #fde68a",
  borderRadius: 18,
  padding: 18,
  width: "900px",
  maxWidth: "95%",
  margin: "0 auto",
  boxShadow: "0px 8px 20px rgba(0,0,0,0.08)"
}}>
  {questions.length === 0 ? (
    <p style={{
      textAlign: "center",
      fontSize: "16px",
      color: "gray",
      padding: 20
    }}>
      😴 No questions yet... Ask something anonymously!
    </p>
  ) : (
    <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 15
    }}>
      {questions.map((q, index) => (
        <div
          key={q._id}
          style={{
            padding: "15px 18px",
            borderRadius: 16,
            border: "1px solid #fbbf24",
            background: "#fff7ed",
            transition: "0.3s",
            cursor: "pointer",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.02)";
            e.currentTarget.style.boxShadow = "0px 6px 12px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          {/* LEFT SIDE MESSAGE */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p style={{
              margin: 0,
              fontSize: "16px",
              fontWeight: "600",
              color: "#7c2d12"
            }}>
              ❓ {q.message}
            </p>

            <p style={{
              margin: 0,
              fontSize: "14px",
              fontWeight: "bold",
              color: "#92400e"
            }}>
              👍 Upvotes: {q.upvotes.length}
            </p>
          </div>

          {/* RIGHT SIDE BUTTON */}
          <button
            onClick={() => upvote(q._id)}
            style={{
              background: "#f97316",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: 12,
              fontWeight: "bold",
              cursor: "pointer",
              transition: "0.3s",
              boxShadow: "0px 4px 10px rgba(0,0,0,0.15)"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#ea580c";
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f97316";
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            🔥 Upvote
          </button>
        </div>
      ))}
    </div>
  )}
</div>

    </div>
  );
}
