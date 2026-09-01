const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
// const upload = require("../middleware/uploadMiddleware");
const  {registerUser, getProfile, loginUser, logout, updateUser} = require("../controllers/userController");
const { registerHospital, getHospitalProfile, loginHospital } = require("../controllers/hospitalController");
const hospitalAuthMiddleware = require("../middleware/hospitalAuthMiddleware");
const { createBloodRequest, getBloodRequest, deleteBloodRequest } = require("../controllers/bloodRequestController");
const { registerBloodBank, loginBloodBank, getBloodBankProfile } = require("../controllers/bloodBankController");
const bloodBankAuthMiddleware = require("../middleware/bloodBankAuthMiddleware");

// user Route
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.get("/profile", authMiddleware, getProfile);
router.put("/profile/update/:id", authMiddleware, updateUser);

// Hospital Route
router.post("/register-hospital", registerHospital);
router.post("/login-hospital", loginHospital);
router.get("/hospital-profile", hospitalAuthMiddleware, getHospitalProfile );

// Blood Bank Route
router.post("/register-bloodbank", registerBloodBank);
router.post("/login-bloodbank", loginBloodBank);
router.get("/bloodbank-profile", bloodBankAuthMiddleware, getBloodBankProfile );

// Create Blood Request
router.post("/create-blood-request",authMiddleware, createBloodRequest);
router.get("/all-blood-request",authMiddleware, getBloodRequest);
router.delete("/delete-bloodrequest/:id", deleteBloodRequest);

// router.post("/image", upload.array("images", 2), uploadImage);

module.exports = router;