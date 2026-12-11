const BloodBank = require("../models/BloodBank");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const sendEmail = require("../utils/sendEmail");

const registerBloodBank = async (req, res) => {
  try {
    const {
      bloodBankName,
      bloodBankType,
      registrationNumber,
      email,
      phone,
      country,
      state,
      city,
      pincode,
      completeAddress,
      location,
      authorizedPersonName,
      authorizedPersonEmail,
      authorizedPersonPhone,
      password,
      Cpassword,
      services,
      terms
    } = req.body;

    const emailExist = await BloodBank.findOne({ email });
    const mobileExist = await BloodBank.findOne({ phone });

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

     const bloodStatus = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
      (bloodGroup) => ({
        bloodGroup,
        status: "Available",
      }),
    );

    const register = await BloodBank.create({
      bloodBankName,
      bloodBankType,
      registrationNumber,
      email,
      phone,
      country,
      state,
      city,
      pincode,
      completeAddress,
      location,
      authorizedPersonName,
      authorizedPersonEmail,
      authorizedPersonPhone,
      password : hashPassword,
      services,
      terms,
      bloodStatus,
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
        type: "BloodBank"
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
      role: "BloodBank",
      message: "Blood bank registered successfully!",
    })
    
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const loginBloodBank = async (req, res) => {
  try {
    const { email, password } = req.body;

    const bloodBank = await BloodBank.findOne({ email });

    if (!bloodBank) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const verify = await bcrypt.compare(password, bloodBank.password)

    if(!verify){
        return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const generateToken = jwt.sign(
      {
        id: bloodBank._id,
        type: "BloodBank"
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
      role: "Bloodbank",
      message: "You are loggedin successfully!",
    })
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getBloodBankProfile = async (req, res) => {
  res.json({
    success: true,
    bloodbank: req.bloodBank,
  });
};

const updateBloodBank = async (req, res) => {
  try {
    const bloodbank = await BloodBank.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bloodbank) {
      return res.status(404).json({
        message: "Blood Bank not found ",
      });
    }
    res.status(200).json({
      message: "Profile updated successfully",
      bloodbank,
    });
  } catch (error) {
    console.error("Update user error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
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
module.exports = { registerBloodBank, loginBloodBank , getBloodBankProfile, updateBloodBank};
