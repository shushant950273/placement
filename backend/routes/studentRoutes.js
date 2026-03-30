const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/studentController");

const router = express.Router();

router.get("/profile", auth, role("student"), ctrl.getProfile);
router.put("/profile", auth, role("student"), ctrl.updateProfile);
router.get("/drives", auth, role("student"), ctrl.getEligibleDrives);
router.post("/apply/:driveId", auth, role("student"), ctrl.applyDrive);
router.get("/results", auth, role("student"), ctrl.getResults);
router.post("/ai/resume-analysis", auth, role("student"), ctrl.analyzeResume);
router.get("/ai/interview-questions", auth, role("student"), ctrl.generateInterview);
router.get("/notifications", auth, role("student"), ctrl.getNotifications);
router.get("/dashboard-summary", auth, role("student"), ctrl.getDashboardSummary);
router.get("/ai/job-matching", auth, role("student"), ctrl.getJobRecommendations);
router.get("/leaderboard", auth, role("student"), ctrl.getLeaderboard);
router.post("/interviews/schedule", auth, role("student"), ctrl.scheduleInterview);
router.get("/placement-history", auth, role("student"), ctrl.getPlacementHistory);
router.post("/offer-letter", auth, role("student"), ctrl.generateOfferLetter);

module.exports = router;
