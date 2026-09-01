const jwt = require("jsonwebtoken");

const User = require("../models/User");
const Hospital = require("../models/Hospital");
const BloodBank = require("../models/BloodBank");

const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Not Authenticated",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let account;

    if (decoded.type === "User") {
      account = await User.findById(decoded.id).select("-password");
    }

    else if (decoded.type === "Hospital") {
      account = await Hospital.findById(decoded.id).select("-password");
    }

    else if (decoded.type === "BloodBank") {
      account = await BloodBank.findById(decoded.id).select(
        "-authorizedPerson.password"
      );
    }

    else {
      return res.status(401).json({
        message: "Invalid account type",
      });
    }

    if (!account) {
      return res.status(401).json({
        message: "Account not found",
      });
    }

    req.user = {
      ...account.toObject(),
      type: decoded.type,
    };

    next();

  } catch (error) {
    console.error("Auth Error:", error);

    return res.status(403).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = authMiddleware;