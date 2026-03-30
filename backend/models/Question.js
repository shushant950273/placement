const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["mcq", "coding"], required: true },
    prompt: { type: String, required: true },
    options: [String],
    answer: String,
    marks: { type: Number, default: 1 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Question", questionSchema);
