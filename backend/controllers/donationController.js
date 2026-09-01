const Donation = require("../models/Donation");

// Create Donation
const createDonation = async (req, res) => {
  try {
    const {
      requestId,
      bloodGroup,
      unitsDonated,
      donationDate,
      notes,
    } = req.body;

    const donor = req.user;

    if (!donor) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const donation = await Donation.create({
      donorId: donor._id,
      requestId,
      bloodGroup,
      unitsDonated,
      donationDate,
      notes,
      status: "scheduled",
    });

    res.status(201).json({
      success: true,
      message: "Donation created successfully",
      data: donation,
    });
  } catch (error) {
    console.error("Create Donation Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get My Donation History
const getDonationHistory = async (req, res) => {
  try {
    const donor = req.user;

    if (!donor) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const donations = await Donation.find({
      donorId: donor._id,
    })
      .populate("requestId")
      .sort({ donationDate: -1 });

    res.status(200).json({
      success: true,
      data: donations,
    });
  } catch (error) {
    console.error("Get Donation History Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get Single Donation
const getDonationById = async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await Donation.findOne({
      _id: id,
      donorId: req.user._id,
    }).populate("requestId");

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


// Update Donation Status
const updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatus = [
      "scheduled",
      "completed",
      "cancelled",
    ];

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
      }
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


// Cancel Donation
const cancelDonation = async (req, res) => {
  try {
    const { id } = req.params;

    const donation = await Donation.findOneAndUpdate(
      {
        _id: id,
        donorId: req.user._id,
        status: "scheduled",
      },
      {
        status: "cancelled",
      },
      {
        new: true,
      }
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found or cannot be cancelled",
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


module.exports = {
  createDonation,
  getDonationHistory,
  getDonationById,
  updateDonationStatus,
  cancelDonation,
};