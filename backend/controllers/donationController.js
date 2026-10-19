const Donation = require("../models/Donation");
const BloodRequest = require("../models/BloodRequest");
const User = require("../models/User");

const createDonation = async (req, res) => {
  try {
    const { requestId, bloodGroup, unitsDonated, donationDate, location } =
      req.body;

    const donor = req.user;

    if (!donor) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    const donation = await Donation.create({
      donorId: donor._id,
      requestId,
      bloodGroup,
      unitsDonated,
      donationDate,
      location,
      otp,
    });

    res.status(201).json({
      message: "Donation created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getDonationforDonor = async (req, res) => {
  try {
    const donor = req.user;

    if (!donor) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const donation = await Donation.findOne({
      donorId: donor._id,
      status: "scheduled",
    })
      .populate("requestId")
      .populate("donorId")
      .sort({ donationDate: -1 });

    res.status(200).json({
      success: true,
      data: donation,
    });
  } catch (error) {
    console.error("Get Donation History Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDonationforPatient = async (req, res) => {
  try {
    const patient = req.user;

    if (!patient) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }
    const bloodRequest = await BloodRequest.findOne({
      requesterId: patient._id,
    }).sort({ createdAt: -1 });

    if (!bloodRequest) {
      return res.status(404).json({
        success: false,
        message: "No blood request found",
      });
    }

    const donation = await Donation.findOne({
      requestId: bloodRequest._id,
      status: "scheduled",
    })
      .populate("requestId")
      .populate("donorId")
      .sort({ donationDate: -1 });

    if (!donation) {
      return res.status(404).json({
        success: false,
      });
    }

    res.status(200).json({
      success: true,
      data: donation,
    });
  } catch (error) {
    console.error("Get Donation Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDonationById = async (req, res) => {
  try {
    const donor = req.user;

    const donation = await Donation.find({
      donorId: donor,
    })
      .populate("requestId")
      .populate("donorId");

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found",
      });
    }

    res.status(200).json({
      success: true,
      data: donation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = ["scheduled", "completed", "cancelled"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid donation status",
      });
    }

    const donation = await Donation.findOneAndUpdate(
      {
        _id: id,
        donorId: req.user._id,
      },
      {
        status,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Donation status updated successfully",
      data: donation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const cancelDonation = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const donation = await Donation.findOneAndUpdate(
      {
        requestId: id,
        donorId: user._id,
      },
      {
        $set: {
          status: "cancelled",
        },
      },
      {
        new: true,
      }
    );

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Donation cancelled successfully",
      data: donation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const otpMatch = async (req, res) => {
  try {
    const { id } = req.params;
    const { otp } = req.body;

    if (!id || !otp) {
      return res.status(400).json({
        message: "Request ID and OTP are required",
      });
    }

    const donation = await Donation.findOne({ requestId: id });

    if (!donation) {
      return res.status(404).json({
        message: "Request ID not found",
      });
    }

    if (donation.otp !== otp) {
      return res.status(400).json({
        message: "Invalid OTP",
      });
    }

    donation.otp = undefined;
    donation.status = "completed";

    await User.findByIdAndUpdate(
    donation.donorId,
    {
        $inc: { totalDonation: 1 },
        $set: { lastDonation: new Date() }
    }
);

    await donation.save();

    return res.status(200).json({
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error("OTP Match Error:", error);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  createDonation,
  getDonationforDonor,
  getDonationById,
  updateDonationStatus,
  cancelDonation,
  getDonationforPatient,
  otpMatch,
};
