import Team from "../models/Team.js";
import User from "../models/User.js";

/**
 * ✅ Create Team (Admin only)
 * POST /api/teams/create
 * body: { teamName, managerId(optional) }
 */
export const createTeam = async (req, res) => {
  try {
    const { teamName, managerId } = req.body;

    if (!teamName) {
      return res.status(400).json({ message: "Team name is required" });
    }

    // If managerId provided, check it exists
    let manager = null;
    if (managerId) {
      manager = await User.findById(managerId);
      if (!manager) {
        return res.status(404).json({ message: "Manager not found" });
      }
    }

    const team = await Team.create({
      teamName,
      managerId: managerId || null
    });
    await User.findByIdAndUpdate(req.user._id, { teamId: team._id });


    // If manager was assigned, update manager's teamId also
    if (managerId) {
      await User.findByIdAndUpdate(managerId, { teamId: team._id });
    }

    res.status(201).json({
      message: "✅ Team created successfully",
      team
    });
  } catch (err) {
    res.status(500).json({
      message: "❌ Team creation failed",
      error: err.message
    });
  }
};

/**
 * ✅ Get All Teams (Admin / Manager)
 * GET /api/teams/all
 */
export const getAllTeams = async (req, res) => {
  try {
    const teams = await Team.find().populate("managerId", "name email role");
    res.json(teams);
  } catch (err) {
    res.status(500).json({
      message: "❌ Failed to fetch teams",
      error: err.message
    });
  }
};

/**
 * ✅ Get My Team Details (Employee / Manager / Admin)
 * GET /api/teams/my
 */
export const getMyTeamDetails = async (req, res) => {
  try {
    if (!req.user.teamId) {
      return res.status(404).json({ message: "You are not assigned to any team" });
    }

    const team = await Team.findById(req.user.teamId).populate(
      "managerId",
      "name email role"
    );

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Optional: return members list
    const members = await User.find({ teamId: team._id }).select(
      "name email role"
    );

    res.json({
      team,
      members
    });
  } catch (err) {
    res.status(500).json({
      message: "❌ Failed to get team details",
      error: err.message
    });
  }
};

/**
 * ✅ Assign User to Team (Admin only)
 * PUT /api/teams/assign
 * body: { userId, teamId }
 */
export const assignUserToTeam = async (req, res) => {
  try {
    const { userId, teamId } = req.body;

    if (!userId || !teamId) {
      return res
        .status(400)
        .json({ message: "userId and teamId are required" });
    }

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const team = await Team.findById(teamId);
    if (!team) return res.status(404).json({ message: "Team not found" });

    user.teamId = teamId;
    await user.save();

    res.json({
      message: `✅ ${user.name} assigned to team ${team.teamName}`,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        teamId: user.teamId
      }
    });
  } catch (err) {
    res.status(500).json({
      message: "❌ Failed to assign user to team",
      error: err.message
    });
  }
};
