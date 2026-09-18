const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema(
  {
    donorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "BloodRequest",
      required: true,
    },

    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
      required: true,
    },

    unitsDonated: {
      type: Number,
      required: true,
      min: 1,
    },

    donationDate: {
      type: Date,
      required: true,
    },
    
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },

      coordinates: {
        type: [Number],
        required: true,
      },
    },

    status: {
      type: String,
      enum: ["scheduled", "completed", "cancelled"],
      default: "scheduled",
    },
    otp: {
      type: String,
    }

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Donation", donationSchema);


// BloodRequest
//       ↓
// Donor accepts
//       ↓
// Donation completed
//       ↓
// Donation document created
//       ↓
// Donation History