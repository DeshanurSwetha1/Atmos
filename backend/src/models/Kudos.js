import mongoose from "mongoose";

const kudosSchema = new mongoose.Schema(
  {
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    message: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Kudos", kudosSchema);
