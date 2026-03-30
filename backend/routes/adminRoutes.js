const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/adminController");

const router = express.Router();

router.get("/stats", auth, role("admin"), ctrl.stats);
router.put("/approve-company", auth, role("admin"), ctrl.approveCompany);
router.get("/drives", auth, role("admin"), ctrl.getDrives);
router.post("/drives", auth, role("admin"), ctrl.createDrive);
router.put("/drives/:id", auth, role("admin"), ctrl.updateDrive);
router.delete("/drives/:id", auth, role("admin"), ctrl.deleteDrive);
router.get("/students", auth, role("admin"), ctrl.getStudents);
router.get("/companies", auth, role("admin"), ctrl.getCompanies);

module.exports = router;
