const jwt = require("jsonwebtoken");
const BloodBank = require("../models/BloodBank");

const bloodBankAuthMiddleware = async (req, res, next) => {

  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Not Authenticated" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const bloodBank = await BloodBank.findById(decoded.id).select("-password");

     if (!bloodBank) {
      return res.status(401).json({
        message: "Blood bank not found",
      });
    }

    req.bloodBank = bloodBank;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }

}

module.exports = bloodBankAuthMiddleware;
