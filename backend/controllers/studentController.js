const Drive = require("../models/Drive");
const Application = require("../models/Application");
const StudentProfile = require("../models/StudentProfile");
const { resumeAnalysis, interviewQuestions } = require("../services/aiService");
const Notification = require("../models/Notification");
const Result = require("../models/Result");
const PDFDocument = require("pdfkit");

const getProfile = async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id }).populate(
    "user",
    "name email role"
  );
  res.json(profile);
};

const updateProfile = async (req, res) => {
  const update = req.body;
  const profile = await StudentProfile.findOneAndUpdate(
    { user: req.user._id },
    update,
    { new: true, upsert: true }
  );
  res.json(profile);
};

const getEligibleDrives = async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  const drives = await Drive.find({ isActive: true }).sort({ date: 1 });
  const eligible = drives.filter((drive) => {
    const passCgpa = (profile?.cgpa || 0) >= (drive.eligibility?.minCgpa || 0);
    const passBranch =
      !drive.eligibility?.branches?.length ||
      drive.eligibility.branches.includes(profile?.branch);
    const passSkills =
      !drive.eligibility?.skills?.length ||
      drive.eligibility.skills.every((s) => (profile?.skills || []).includes(s));
    return passCgpa && passBranch && passSkills;
  });
  res.json(eligible);
};

const applyDrive = async (req, res) => {
  const application = await Application.create({
    drive: req.params.driveId,
    student: req.user._id,
  });
  res.status(201).json(application);
};

const getResults = async (req, res) => {
  const applications = await Application.find({ student: req.user._id }).populate("drive");
  res.json(applications);
};

const analyzeResume = async (req, res) => {
  const { resumeText } = req.body;
  const analysis = await resumeAnalysis(resumeText || "");
  res.json(analysis);
};

const generateInterview = async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  const questions = await interviewQuestions("Campus placement role", profile?.skills || []);
  res.json({ questions });
};

const getNotifications = async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(notifications);
};

const getDashboardSummary = async (req, res) => {
  const [profile, notifications, applied] = await Promise.all([
    StudentProfile.findOne({ user: req.user._id }),
    Notification.countDocuments({ user: req.user._id, isRead: false }),
    Application.countDocuments({ student: req.user._id }),
  ]);

  const allDrives = await Drive.find({ isActive: true });
  const eligibleCount = allDrives.filter((drive) => {
    const passCgpa = (profile?.cgpa || 0) >= (drive.eligibility?.minCgpa || 0);
    const passBranch =
      !drive.eligibility?.branches?.length ||
      drive.eligibility.branches.includes(profile?.branch);
    const passSkills =
      !drive.eligibility?.skills?.length ||
      drive.eligibility.skills.every((s) => (profile?.skills || []).includes(s));
    return passCgpa && passBranch && passSkills;
  }).length;

  res.json({
    profileComplete: Boolean(profile?.branch && profile?.cgpa && profile?.skills?.length),
    eligibleCount,
    appliedCount: applied,
    unreadNotifications: notifications,
  });
};

const getJobRecommendations = async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  const drives = await Drive.find({ isActive: true }).sort({ packageLpa: -1 }).limit(20);
  const skills = profile?.skills || [];

  const recommendations = drives
    .map((drive) => {
      const required = drive.eligibility?.skills || [];
      const matched = required.filter((skill) => skills.includes(skill)).length;
      const skillScore = required.length ? matched / required.length : 0.6;
      const cgpaBonus = (profile?.cgpa || 0) >= (drive.eligibility?.minCgpa || 0) ? 0.4 : 0;
      const matchScore = Math.min(100, Math.round((skillScore + cgpaBonus) * 100));
      return { drive, matchScore };
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);

  res.json(recommendations);
};

const getLeaderboard = async (req, res) => {
  const leaderboard = await Result.find({})
    .populate("student", "name")
    .sort({ score: -1, createdAt: 1 })
    .limit(10);
  res.json(leaderboard);
};

const scheduleInterview = async (req, res) => {
  const { companyName, role, slot } = req.body;
  if (!companyName || !role || !slot) {
    return res.status(400).json({ message: "companyName, role and slot are required" });
  }

  const note = await Notification.create({
    user: req.user._id,
    title: "Interview Scheduled",
    message: `${companyName} interview for ${role} at ${slot}`,
  });

  return res.status(201).json(note);
};

const getPlacementHistory = async (req, res) => {
  const profile = await StudentProfile.findOne({ user: req.user._id });
  return res.json(profile?.placementHistory || []);
};

const generateOfferLetter = async (req, res) => {
  const { companyName, role, packageLpa } = req.body;
  if (!companyName || !role || !packageLpa) {
    return res.status(400).json({ message: "companyName, role and packageLpa are required" });
  }

  const doc = new PDFDocument();
  const filename = "offer-letter.pdf";
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  res.setHeader("Content-Type", "application/pdf");

  doc.pipe(res);
  doc.fontSize(20).text("Offer Letter", { align: "center" });
  doc.moveDown();
  doc.fontSize(12).text(`Dear ${req.user.name},`);
  doc.moveDown();
  doc.text(`We are pleased to offer you the position of ${role} at ${companyName}.`);
  doc.text(`Compensation: ${packageLpa} LPA`);
  doc.moveDown();
  doc.text("Congratulations and welcome aboard.");
  doc.end();
};

module.exports = {
  getProfile,
  updateProfile,
  getEligibleDrives,
  applyDrive,
  getResults,
  analyzeResume,
  generateInterview,
  getNotifications,
  getDashboardSummary,
  getJobRecommendations,
  getLeaderboard,
  scheduleInterview,
  getPlacementHistory,
  generateOfferLetter,
};
