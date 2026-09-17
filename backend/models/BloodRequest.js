const mongoose = require("mongoose");

const bloodRequestSchema = mongoose.Schema(
  {
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "requesterType",
    },
    requesterType: {
      type: String,
      enum: ["User", "Hospital", "BloodBank"],
      required: true,
    },
    patientName: {
      type: String,
      required: true,
      trim: true,
    },
    bloodRequestId: {
      type: String,
      required: true,
      unique: true
    },
    email : String,
    mobile: String,
    bloodGroup: {
      type: String,
      enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
      required: true,
    },
    unitsRequired: {
      type: Number,
      required: true,
    },
    address: {
      type: String,
      required: true,
      maxLength:200,
    },
    urgency: {
      type: String,
      enum: ["Normal", "Urgent", "Emergency"],
      default: "Normal",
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
      enum: [
        "active",
        "fulfilled",
        "cancelled",
        "scheduled"
      ],
      default: "active",
    },
    hospital_prescriptions: {
      type: String,
      trim: true,
      maxlength: 200,
    },
  },
  {
    timestamps: true,
  },
);

bloodRequestSchema.index({
  location: "2dsphere",
});

bloodRequestSchema.index({
  status: 1,
  bloodGroup: 1,
});

module.exports = mongoose.model("BloodRequest", bloodRequestSchema);
