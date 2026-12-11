const express = require("express");
const { registerBloodBank, loginBloodBank, getBloodBankProfile, updateBloodBank } = require("../controllers/bloodBankController");
const bloodBankAuthMiddleware = require("../middleware/bloodBankAuthMiddleware");
const router = express.Router();


// Blood Bank Route
router.post("/register-bloodbank", registerBloodBank);
router.post("/login-bloodbank", loginBloodBank);
router.get("/bloodbank-profile", bloodBankAuthMiddleware, getBloodBankProfile);
router.put("/bloodbank-profile/update/:id", bloodBankAuthMiddleware, updateBloodBank );

module.exports = router;