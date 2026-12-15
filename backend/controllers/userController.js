const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// const sendEmail = require("../utils/sendEmail");

const registerUser = async (req, res) => {
  try {
    const {
      fullname,
      email,
      mobile,
      password,
      Cpassword,
      gender,
      dateOfBirth,
      bloodGroup,
      weight,
      lastDonation,
      city,
      state,
      pincode,
      address,
      location,
      terms,
    } = req.body;

    const emailExist = await User.findOne({ email });
    const mobileExist = await User.findOne({ mobile });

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

    const year = new Date().getFullYear();
    const month = new Date().getMonth();
    const date = new Date().getDate();
    const random = Math.floor(1000 + Math.random() * 9000000000000);
    const donorId = `#GBDA-${year}-${month}-${date}-${random}`;
    const register = await User.create({
      fullname,
      email,
      mobile,
      password: hashPassword,
      gender,
      dateOfBirth,
      bloodGroup,
      weight,
      lastDonation,
      city,
      state,
      pincode,
      address,
      location,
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
        type: "User",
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
      role: "User",
      message: "user registered successfully!",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const verify = await bcrypt.compare(password, user.password);

    if (!verify) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const generateToken = jwt.sign(
      {
        id: user._id,
        type: "User",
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
      role: "User",
      message: "You are loggedin successfully!",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const getProfile = async (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
};

const logout = (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.json({
    message: "Logout successful",
  });
};

const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found ",
      });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.error("Update user error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const becomeDonor = async (req, res) => {
  try {
    const year = new Date().getFullYear();
    const month = new Date().getMonth();
    const date = new Date().getDate();
    const random = Math.floor(1000 + Math.random() * 9000000000000);
    const donorId = `#GBDA-${year}-${month}-${date}-${random}`;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { ...req.body, donorId },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found ",
      });
    }

    res.status(200).json({
      message: "Congratulations! Your donor profile is active.",
    });
  } catch (error) {
    console.error("Update user error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const getDonor = async (req, res) => {
  try {
    const user = req.user;

    const getData = await User.find(
      {
        // donor: { $ne: null }
        donor: null,
      },
      {
        donorId: 1,
        donorActive: 1,
        fullname: 1,
        location: 1,
        city: 1,
        isVarified: 1,
      },
    );

    res.status(201).json({
      data: getData,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const searchDonor = async (req, res) => {
  try {
    const { bloodGroup, country, state, hospital, city, multiSearch } = req.query;

    const filter = {
      donorActive: true,
    };

    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (country) filter.country = country;
    if (state) filter.state = state;
    if (hospital) filter.hospital = hospital;
    if (city) {
      filter.city = { $regex: city, $options: "i" };
    }
    if (multiSearch) {
    filter.$or = [
        { fullname: { $regex: multiSearch, $options: "i" } },
        { donorId: { $regex: multiSearch, $options: "i" } }
    ];
}

    const search = await User.find(filter);

    if(search.length == 0){
      res.status(200).json({
        message: "Donor not available",
        data: search,
      });
    }else{
      res.status(200).json({
        message: "Donor list retrieved successfully",
        data: search,
      });
    }
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// exports.deleteUser = async (req, res) => {
//   try {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ message: "User deleted" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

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
module.exports = {
  registerUser,
  getProfile,
  loginUser,
  logout,
  updateUser,
  becomeDonor,
  getDonor,
  searchDonor,
};
