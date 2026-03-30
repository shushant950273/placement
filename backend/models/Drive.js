const mongoose = require("mongoose");

const driveSchema = new mongoose.Schema(
  {
    company: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
    companyName: { type: String, default: "" },
    role: { type: String, required: true },
    packageLpa: { type: Number, required: true },
    vacancy: { type: Number, required: true },
    date: { type: Date, required: true },
    deadline: { type: Date, default: null },
    description: { type: String, default: "" },
    eligibility: {
      minCgpa: { type: Number, default: 0 },
      branches: [String],
      skills: [String],
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Drive", driveSchema);
