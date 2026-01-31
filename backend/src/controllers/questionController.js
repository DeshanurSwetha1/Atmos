import Question from "../models/Question.js";

export const askQuestion = async (req, res) => {
  try {
    const { message } = req.body;
    if (!req.user.teamId) {
      return res.status(400).json({ message: "TeamId is required" });
    }

    const question = await Question.create({
      teamId: req.user.teamId,
      message,
      createdBy: req.user._id,
      upvotes: [],
    });

    req.io.to(String(req.user.teamId)).emit("new_question", question);

    res.json(question);
  } catch (err) {
    res.status(500).json({ message: "Question failed", error: err.message });
  }
};

export const upvoteQuestion = async (req, res) => {
  try {
    const q = await Question.findById(req.params.id);
    if (!q) return res.status(404).json({ message: "Question not found" });

    const already = q.upvotes.includes(req.user._id);
    if (!already) q.upvotes.push(req.user._id);

    await q.save();

    req.io.to(String(req.user.teamId)).emit("upvote_updated", q);

    res.json(q);
  } catch (err) {
    res.status(500).json({ message: "Upvote failed", error: err.message });
  }
};

export const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({ teamId: req.user.teamId }).sort({
      createdAt: -1
    });
    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed", error: err.message });
  }
};
