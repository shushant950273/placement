const Test = require("../models/Test");
const Question = require("../models/Question");
const Result = require("../models/Result");

const getTestById = async (req, res) => {
  const test = await Test.findById(req.params.id).populate("questions");
  res.json(test);
};

const submitTest = async (req, res) => {
  const { testId, answers, tabSwitches } = req.body;
  const test = await Test.findById(testId).populate("questions");
  if (!test) return res.status(404).json({ message: "Test not found" });

  let score = 0;
  for (const q of test.questions) {
    if (q.type === "mcq" && answers?.[q._id] === q.answer) {
      score += q.marks || 1;
    }
  }

  const result = await Result.create({
    test: testId,
    student: req.user._id,
    score,
    tabSwitches: tabSwitches || 0,
    codingOutput: answers?.codingOutput || "",
  });
  res.status(201).json(result);
};

const createQuestion = async (req, res) => {
  const question = await Question.create(req.body);
  res.status(201).json(question);
};

module.exports = { getTestById, submitTest, createQuestion };
