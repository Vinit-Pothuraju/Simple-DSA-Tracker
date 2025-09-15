import mongoose from "mongoose";

const problemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    practiceCount: { type: Number, default: 0 },
    lastPracticed: { type: Date },
    nextDue: { type: Date },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Problem", problemSchema);
