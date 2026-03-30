const mongoose = require("mongoose");

const testSchema = new mongoose.Schema(
  {
    drive: { type: mongoose.Schema.Types.ObjectId, ref: "Drive", required: true },
    title: String,
    durationMins: { type: Number, default: 60 },
    questions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
    startsAt: Date,
    endsAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Test", testSchema);
