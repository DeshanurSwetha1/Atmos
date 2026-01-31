import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { submitPulse, getPulseSummary } from "../controllers/pulseController.js";

const router = express.Router();

router.post("/submit", protect, submitPulse);
router.get("/summary", protect, getPulseSummary);

export default router;
