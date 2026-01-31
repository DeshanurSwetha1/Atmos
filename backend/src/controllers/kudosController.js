import Kudos from "../models/Kudos.js";

export const sendKudos = async (req, res) => {
  try {
    const { message } = req.body;
    if (!req.user.teamId) {
      return res.status(400).json({ message: "TeamId is required" });
    }

    const kudos = await Kudos.create({
      teamId: req.user.teamId,
      fromUserId: req.user._id,
      message
    });

    req.io.to(String(req.user.teamId)).emit("new_kudos", kudos);

    res.json(kudos);
  } catch (err) {
    res.status(500).json({ message: "Kudos failed", error: err.message });
  }
};

export const getKudosFeed = async (req, res) => {
  try {
    const feed = await Kudos.find({ teamId: req.user.teamId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(feed);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed", error: err.message });
  }
};
