const express = require("express");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/testController");

const router = express.Router();

router.get("/:id", auth, ctrl.getTestById);
router.post("/submit", auth, role("student"), ctrl.submitTest);
router.post("/question", auth, role("company", "admin"), ctrl.createQuestion);

module.exports = router;
