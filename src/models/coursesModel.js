import mongoose from "mongoose";

const DegreeSchema = new mongoose.Schema({
  degree: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  fullForm: { type: String, required: true },
  university: { type: String, required: true },
  lastDateApply: { type: String, required: true },
  subjects: [String],
});

export default mongoose.models.Degree || mongoose.model("Degree", DegreeSchema);
