import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  askQuestion,
  upvoteQuestion,
  getQuestions
} from "../controllers/questionController.js";

const router = express.Router();

router.post("/ask", protect, askQuestion);
router.get("/live", protect, getQuestions);
router.post("/upvote/:id", protect, upvoteQuestion);

export default router;
