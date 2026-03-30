const Drive = require("../models/Drive");
const Application = require("../models/Application");
const Test = require("../models/Test");
const Notification = require("../models/Notification");

const createDrive = async (req, res) => {
  const drive = await Drive.create({ ...req.body, company: req.user._id });
  res.status(201).json(drive);
};

const getApplicants = async (req, res) => {
  const applicants = await Application.find({ drive: req.params.driveId }).populate(
    "student",
    "name email"
  );
  res.json(applicants);
};

const shortlist = async (req, res) => {
  const { applicationId, status } = req.body;
  const application = await Application.findByIdAndUpdate(
    applicationId,
    { status },
    { new: true }
  );
  if (application) {
    await Notification.create({
      user: application.student,
      title: "Application Update",
      message: `Your status is now: ${status}`,
    });
  }
  res.json(application);
};

const createTest = async (req, res) => {
  const test = await Test.create(req.body);
  res.status(201).json(test);
};

const analytics = async (req, res) => {
  const drives = await Drive.find({ company: req.user._id });
  const driveIds = drives.map((d) => d._id);
  const applicationsCount = await Application.countDocuments({ drive: { $in: driveIds } });
  const selectedCount = await Application.countDocuments({
    drive: { $in: driveIds },
    status: "selected",
  });

  res.json({
    drives: drives.length,
    applicationsCount,
    selectionRatio: applicationsCount ? (selectedCount / applicationsCount) * 100 : 0,
  });
};

module.exports = { createDrive, getApplicants, shortlist, createTest, analytics };
