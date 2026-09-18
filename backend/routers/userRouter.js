const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
// const upload = require("../middleware/uploadMiddleware");
const  {registerUser, getProfile, loginUser, logout, updateUser, becomeDonor, getDonor} = require("../controllers/userController");
const { registerHospital, getHospitalProfile, loginHospital } = require("../controllers/hospitalController");
const hospitalAuthMiddleware = require("../middleware/hospitalAuthMiddleware");
const { createBloodRequest, getBloodRequest, deleteBloodRequest, getActiveAndScheduledBloodRequest, getFulfilledAndCanceledBloodRequest, updateBloodRequest, BloodRequestStatusCancel, BloodRequestStatusfulfilled } = require("../controllers/bloodRequestController");
const { registerBloodBank, loginBloodBank, getBloodBankProfile } = require("../controllers/bloodBankController");
const bloodBankAuthMiddleware = require("../middleware/bloodBankAuthMiddleware");
const { createDonation, cancelDonation, getDonationforDonor, getDonationforPatient, otpMatch } = require("../controllers/donationController");
const { createContact } = require("../controllers/ContactController");

// user Route
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.get("/profile", authMiddleware, getProfile);
router.put("/profile/update/:id", authMiddleware, updateUser);
router.put("/profile/become-donor/:id", authMiddleware, becomeDonor);

// Hospital Route
router.post("/register-hospital", registerHospital);
router.post("/login-hospital", loginHospital);
router.get("/hospital-profile", hospitalAuthMiddleware, getHospitalProfile );

// Blood Bank Route
router.post("/register-bloodbank", registerBloodBank);
router.post("/login-bloodbank", loginBloodBank);
router.get("/bloodbank-profile", bloodBankAuthMiddleware, getBloodBankProfile );

// Blood Request Route
router.post("/create-blood-request",authMiddleware, createBloodRequest);
router.get("/all-blood-request",authMiddleware, getBloodRequest);
router.get("/active-blood-request",authMiddleware, getActiveAndScheduledBloodRequest);
router.get("/fulfilledandcancelled-blood-request",authMiddleware, getFulfilledAndCanceledBloodRequest);
router.put("/blood-request/update/:id", authMiddleware, updateBloodRequest);
router.put("/blood-request/cancel/:id", authMiddleware, BloodRequestStatusCancel);
router.put("/blood-request/fulfill/:id", authMiddleware, BloodRequestStatusfulfilled);

// Donation Route
router.post("/create-donation",authMiddleware, createDonation);
router.get("/get-donation-donor",authMiddleware, getDonationforDonor);
router.get("/get-donation-patient",authMiddleware, getDonationforPatient);
router.put("/update-status/:id",authMiddleware, cancelDonation);
router.put("/donation/otp/:id",authMiddleware, otpMatch);

// Contact Route
router.post("/create-contact", createContact);
router.get("/all-donor",authMiddleware, getDonor);

// donor Route


// router.post("/image", upload.array("images", 2), uploadImage);

module.exports = router;