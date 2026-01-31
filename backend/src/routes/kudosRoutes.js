import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { sendKudos, getKudosFeed } from "../controllers/kudosController.js";

const router = express.Router();

router.post("/send", protect, sendKudos);
router.get("/feed", protect, getKudosFeed);

export default router;
