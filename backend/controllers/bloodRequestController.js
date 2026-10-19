const BloodRequest = require("../models/BloodRequest");

const createBloodRequest = async (req, res) => {
  try {
    const {
      patientName,
      bloodGroup,
      unitsRequired,
      address,
      urgency,
      location,
      hospital_prescriptions,
    } = req.body;

    const user = req.user;

    if (!user) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const random = Math.floor(1000 + Math.random() * 900000);
    const bloodRequestId = `#GBDA-${user._id}${random}`;

    const bloodRequest = await BloodRequest.create({
      requesterId: user._id,
      requesterType: req.user.type,
      bloodRequestId,
      patientName,
      email: user.email,
      mobile: user.mobile,
      bloodGroup,
      unitsRequired,
      address,
      urgency,
      location,
      hospital_prescriptions,
    });

    res.status(201).json({
      message: "Blood request created successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getBloodRequest = async (req, res) => {
  try {
    const user = req.user;

    const getData = await BloodRequest.find({
      requesterId: user._id,
    });

    res.status(201).json({
      data: getData,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getActiveAndScheduledBloodRequest = async (req, res) => {
  try {
    const user = req.user;

    const getData = await BloodRequest.find({
      requesterId: user._id,
      status: { $in: ["active", "scheduled"] },
    });

    res.status(200).json({
      data: getData,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const donationRequest = async (req, res) => {
  try {
    const getData = await BloodRequest.find({
      status: "active",
      requesterId: { $ne: req.user._id },
    });

    res.status(200).json({
      data: getData,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getFulfilledAndCanceledBloodRequest = async (req, res) => {
  try {
    const user = req.user;

    const getData = await BloodRequest.find({
      requesterId: user._id,
      status: { $in: ["fulfilled", "cancelled"] },
    });
    res.status(201).json({
      data: getData,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const deleteBloodRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    const deleteData = await BloodRequest.deleteOne({
      _id: id,
      requesterId: user._id,
    });

    if (deleteData.deletedCount === 0) {
      return res.status(404).json({
        message: "Blood request not found",
      });
    }

    res.status(200).json({
      message: "Blood request deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateBloodRequest = async (req, res) => {
  try {
    const bloodRequest = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!bloodRequest) {
      return res.status(404).json({
        message: "Blood Request not found ",
      });
    }

    res.status(200).json({
      message: "Blood Request updated successfully",
      bloodRequest,
    });
  } catch (error) {
    console.error("Update blood Request error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const BloodRequestStatusCancel = async (req, res) => {
  try {
    const bloodRequest = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      {
        status: "cancelled",
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!bloodRequest) {
      return res.status(404).json({
        message: "Blood Request not found ",
      });
    }

    res.status(200).json({
      message: "Blood Request updated successfully",
      bloodRequest,
    });
  } catch (error) {
    console.error("Update blood Request error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const BloodRequestStatusfulfilled = async (req, res) => {
  try {
    const bloodRequest = await BloodRequest.findByIdAndUpdate(
      req.params.id,
      {
        status: "fulfilled",
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!bloodRequest) {
      return res.status(404).json({
        message: "Blood Request not found ",
      });
    }

    res.status(200).json({
      message: "Blood Request updated successfully",
      bloodRequest,
    });
  } catch (error) {
    console.error("Update blood Request error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBloodRequest,
  getBloodRequest,
  getFulfilledAndCanceledBloodRequest,
  deleteBloodRequest,
  getActiveAndScheduledBloodRequest,
  donationRequest,
  updateBloodRequest,
  BloodRequestStatusCancel,
  BloodRequestStatusfulfilled,
};
