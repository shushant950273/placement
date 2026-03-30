const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true },
    branch: String,
    cgpa: Number,
    skills: [String],
    resumeUrl: String,
    placementHistory: [
      {
        company: String,
        role: String,
        packageLpa: Number,
        date: Date,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("StudentProfile", studentProfileSchema);
