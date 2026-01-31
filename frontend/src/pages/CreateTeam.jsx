import React, { useState } from "react";
import { createTeam } from "../services/teamApi";
import { useNavigate } from "react-router-dom";

export default function CreateTeam() {
  const nav = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [teamName, setTeamName] = useState("");
  const [managerId, setManagerId] = useState("");
  const [createdTeam, setCreatedTeam] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCreateTeam = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = await createTeam(teamName, managerId);

      setCreatedTeam(data.team);
      alert("✅ Team Created Successfully!");

      setTeamName("");
      setManagerId("");
    } catch (err) {
      alert(
        err?.response?.data?.message ||
          "❌ Failed to create team. Only Admin can create."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyTeamId = async () => {
    if (!createdTeam?._id) return;
    await navigator.clipboard.writeText(createdTeam._id);
    alert("✅ Team ID copied!");
  };

  // If user not logged in
  if (!user?.token) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Create Team</h2>
        <p>❌ You must login first.</p>
        <button onClick={() => nav("/")}>Go to Login</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>✅ Create Team - ATMOS</h2>

      <p>
        ⚠️ Note: By default, <b>only Admin</b> can create team.
      </p>

      <form onSubmit={handleCreateTeam}>
        <div>
          <label>Team Name:</label>
          <br />
          <input
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="Eg: Team-A"
            required
            style={{ width: 250 }}
          />
        </div>

        <br />

        <div>
          <label>Manager ID (optional):</label>
          <br />
          <input
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
            placeholder="Paste manager MongoDB ID (optional)"
            style={{ width: 350 }}
          />
        </div>

        <br />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Team"}
        </button>
      </form>

      <br />

      {createdTeam && (
        <div style={{ border: "1px solid gray", padding: 15, width: 500 }}>
          <h3>🎉 Team Created</h3>
          <p>
            <b>Team Name:</b> {createdTeam.teamName}
          </p>
          <p>
            <b>Team ID:</b> {createdTeam._id}
          </p>

          <button onClick={copyTeamId}>📋 Copy Team ID</button>
        </div>
      )}

      <br />

      <button onClick={() => nav("/")}>⬅️ Back to Login</button>
    </div>
  );
}
