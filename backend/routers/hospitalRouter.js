const express = require("express");
const router = express.Router();
const { registerHospital, getHospitalProfile, loginHospital, updateHospital } = require("../controllers/hospitalController");
const hospitalAuthMiddleware = require("../middleware/hospitalAuthMiddleware");

// Hospital Route
router.post("/register-hospital", registerHospital);
router.post("/login-hospital", loginHospital);
router.get("/hospital-profile", hospitalAuthMiddleware, getHospitalProfile );
router.put("/hospital-profile/update/:id", hospitalAuthMiddleware, updateHospital );

module.exports = router;