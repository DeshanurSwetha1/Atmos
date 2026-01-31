import API from "./api";

export const createTeam = async (teamName, managerId = "") => {
  const payload = { teamName };

  // managerId optional
  if (managerId.trim() !== "") payload.managerId = managerId;

  const res = await API.post("/teams/create", payload);
  return res.data;
};

export const getAllTeams = async () => {
  const res = await API.get("/teams/all");
  return res.data;
};
