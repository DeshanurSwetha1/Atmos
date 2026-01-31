import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

import {
  createTeam,
  getAllTeams,
  getMyTeamDetails,
  assignUserToTeam
} from "../controllers/teamController.js";

const router = express.Router();

/**
 * ✅ Create a team (Only Admin)
 * POST /api/teams/create
 */
router.post("/create", protect, allowRoles("admin","manager"), createTeam);

/**
 * ✅ Get all teams (Admin / Manager)
 * GET /api/teams/all
 */
router.get("/all", protect, allowRoles("admin", "manager"), getAllTeams);

/**
 * ✅ Get logged-in user's team details (Employee/Manager/Admin)
 * GET /api/teams/my
 */
router.get("/my", protect, getMyTeamDetails);

/**
 * ✅ Assign a user to a team (Admin only)
 * PUT /api/teams/assign
 * body: { userId, teamId }
 */
router.put("/assign", protect, allowRoles("admin"), assignUserToTeam);

export default router;
