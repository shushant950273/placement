const { ChatOpenAI } = require("@langchain/openai");

const getModel = () => {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  return new ChatOpenAI({ model: "gpt-4o-mini", temperature: 0.3 });
};

const resumeAnalysis = async (resumeText) => {
  const model = getModel();
  if (!model) {
    return { score: 72, summary: "AI key missing. Fallback score generated." };
  }

  const response = await model.invoke([
    {
      role: "system",
      content:
        "You are a placement resume evaluator. Return short JSON-like text with score and summary.",
    },
    { role: "user", content: `Analyze this resume:\n${resumeText}` },
  ]);
  return { summary: response.content };
};

const interviewQuestions = async (role, skills) => {
  const model = getModel();
  if (!model) {
    return [
      `Explain a project where you used ${skills?.[0] || "your main skill"}.`,
      `Why are you fit for ${role}?`,
    ];
  }

  const response = await model.invoke(
    `Generate 5 interview questions for ${role} based on skills: ${(skills || []).join(", ")}`
  );
  return String(response.content)
    .split("\n")
    .filter(Boolean);
};

module.exports = { resumeAnalysis, interviewQuestions };
