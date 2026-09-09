const Hospital = require("../models/Hospital");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const sendEmail = require("../utils/sendEmail");

const registerHospital = async (req, res) => {
  try {
    const {
      hospitalName,
      hospitalType,
      regNumber,
      hospitalEmail,
      hospitalPhoneNo,
      hospitalEmergencyPhoneNo,
      country,
      city,
      state,
      pincode,
      address,
      location,
      adminName,
      adminEmail,
      adminPhone,
      password,
      Cpassword,
      services,
      terms
    } = req.body;

    const emailExist = await Hospital.findOne({ hospitalEmail });
    const mobileExist = await Hospital.findOne({ hospitalPhoneNo });

    if (emailExist) {
      return res.status(500).json({
        message: "Email already exists",
      });
    }
    if (mobileExist) {
      return res.status(500).json({
        message: "Mobile No. already exists",
      });
    }

    if (password !== Cpassword) {
      return res.status(500).json({
        message: "Password doesn't match",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const register = await Hospital.create({
      hospitalName,
      hospitalType,
      regNumber,
      hospitalEmail,
      hospitalPhoneNo,
      hospitalEmergencyPhoneNo,
      country,
      city,
      state,
      pincode,
      address,
      location,
      adminName,
      adminEmail,
      adminPhone,
      password : hashPassword,
      services,
      terms,
      otp,
      otpExpiry: Date.now() + 10 * 60 * 1000,
    });

    //     await sendEmail(
    //     email,
    //     "Email Varificaton",
    //     "your OTP is"+otp
    // )

    const generateToken = jwt.sign(
      {
        id: register._id,
        type: "Hospital"
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", generateToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "Hospital registered successfully!",
    })
    
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const loginHospital = async (req, res) => {
  try {
    const { hospitalEmail, password } = req.body;

    const hospital = await Hospital.findOne({ hospitalEmail });

    if (!hospital) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const verify = await bcrypt.compare(password, hospital.password)

    if(!verify){
        return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const generateToken = jwt.sign(
      {
        id: hospital._id,
        type: "Hospital"
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", generateToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "You are loggedin successfully!",
    })
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getHospitalProfile = async (req, res) => {
  res.json({
    success: true,
    hospital: req.hospital,
  });
};



// const uploadImage = async (req, res) => {
//   res.status(200).json({
//     success: true,
//     file: req.file,
//   });
// };
// const register = async (req, res) => {
//   const otp = Math.floor(100000 + Math.random() * 900000).toString();

//   await User.create({
//     name,
//     email,
//     password: hashedPassword,
//     otp,
//     otpExpiry: Date.now() + 10 * 60 * 1000,
//   });

//   await sendEmail(
//     email,
//     "Email Varificaton",
//     "your OTP is"+otp
//   )
// };

// module.exports = { registerUser, loginUser, getProfile, uploadImage };
module.exports = { registerHospital, getHospitalProfile , loginHospital};
