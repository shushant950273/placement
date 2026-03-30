const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/companyController");

const router = express.Router();

router.post("/drive", auth, role("company"), ctrl.createDrive);
router.get("/applicants/:driveId", auth, role("company"), ctrl.getApplicants);
router.put("/shortlist", auth, role("company"), ctrl.shortlist);
router.post("/test", auth, role("company"), ctrl.createTest);
router.get("/analytics", auth, role("company"), ctrl.analytics);

module.exports = router;
