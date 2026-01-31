import Pulse from "../models/Pulse.js";

export const submitPulse = async (req, res) => {
  try {
    const { mood } = req.body;

    const pulse = await Pulse.create({
      teamId: req.user.teamId,
      userId: req.user._id,
      mood
    });

    // Send update to managers
    req.io.to(String(req.user.teamId)).emit("pulse_updated", pulse);

    res.json({ message: "Pulse submitted", pulse });
  } catch (err) {
    res.status(500).json({ message: "Pulse failed", error: err.message });
  }
};

export const getPulseSummary = async (req, res) => {
  try {
    const pulses = await Pulse.find({ teamId: req.user.teamId });

    const summary = { light: 0, good: 0, heavy: 0 };
    pulses.forEach((p) => summary[p.mood]++);

    res.json(summary);
  } catch (err) {
    res.status(500).json({ message: "Summary failed", error: err.message });
  }
};
