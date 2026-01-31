import mongoose from "mongoose";

const pulseSchema = new mongoose.Schema(
  {
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    mood: { type: String, enum: ["light", "good", "heavy"], required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Pulse", pulseSchema);
