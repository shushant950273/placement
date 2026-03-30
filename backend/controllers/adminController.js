const User = require("../models/User");
const Drive = require("../models/Drive");
const Application = require("../models/Application");
const StudentProfile = require("../models/StudentProfile");
const CompanyProfile = require("../models/CompanyProfile");

const approveCompany = async (req, res) => {
  const { companyUserId, isApproved } = req.body;
  const user = await User.findByIdAndUpdate(
    companyUserId,
    { isApproved: typeof isApproved === "boolean" ? isApproved : true },
    { new: true }
  ).select("-password");
  res.json(user);
};

const stats = async (req, res) => {
  const drives = await Drive.find({});
  const highest = drives.length ? Math.max(...drives.map((d) => d.packageLpa || 0)) : 0;
  const average = drives.length
    ? drives.reduce((acc, d) => acc + (d.packageLpa || 0), 0) / drives.length
    : 0;

  res.json({
    users: await User.countDocuments(),
    students: await User.countDocuments({ role: "student" }),
    companies: await User.countDocuments({ role: "company" }),
    drives: drives.length,
    applications: await Application.countDocuments(),
    highestPackage: highest,
    averagePackage: Number(average.toFixed(2)),
  });
};

const getDrives = async (req, res) => {
  const drives = await Drive.find({}).sort({ createdAt: -1 });
  res.json(drives);
};

const createDrive = async (req, res) => {
  const {
    companyName,
    role,
    packageLpa,
    vacancy,
    date,
    deadline,
    description,
    eligibility,
  } = req.body;

  const drive = await Drive.create({
    companyName: companyName || "",
    role,
    packageLpa,
    vacancy,
    date,
    deadline: deadline || null,
    description: description || "",
    eligibility: eligibility || {},
    isActive: true,
  });
  res.status(201).json(drive);
};

const updateDrive = async (req, res) => {
  const drive = await Drive.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(drive);
};

const deleteDrive = async (req, res) => {
  await Drive.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
};

const getStudents = async (req, res) => {
  const students = await User.find({ role: "student" }).select("name email role").lean();
  const profiles = await StudentProfile.find({ user: { $in: students.map((s) => s._id) } }).lean();
  const byUser = new Map(profiles.map((p) => [String(p.user), p]));

  res.json(
    students.map((s) => {
      const p = byUser.get(String(s._id)) || {};
      return { ...s, branch: p.branch || "", cgpa: p.cgpa || 0, skills: p.skills || [] };
    })
  );
};

const getCompanies = async (req, res) => {
  const companies = await User.find({ role: "company" })
    .select("name email role isApproved")
    .lean();
  const profiles = await CompanyProfile.find({ user: { $in: companies.map((c) => c._id) } }).lean();
  const byUser = new Map(profiles.map((p) => [String(p.user), p]));

  res.json(
    companies.map((c) => {
      const p = byUser.get(String(c._id)) || {};
      return { ...c, companyName: p.companyName || c.name };
    })
  );
};

module.exports = {
  approveCompany,
  stats,
  getDrives,
  createDrive,
  updateDrive,
  deleteDrive,
  getStudents,
  getCompanies,
};
