const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    test: { type: mongoose.Schema.Types.ObjectId, ref: "Test", required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    score: Number,
    tabSwitches: { type: Number, default: 0 },
    codingOutput: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Result", resultSchema);
