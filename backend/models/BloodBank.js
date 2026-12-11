const mongoose = require("mongoose");

const bloodBankSchema = new mongoose.Schema(
  {
    bloodBankName: {
      type: String,
      required: true,
      trim: true,
    },

    bloodBankType: {
      type: String,
      enum: ["Government", "Private", "Trust", "Other"],
      required: true,
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    country: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
    },

    pincode: {
      type: String,
      required: true,
    },

    completeAddress: {
      type: String,
      required: true,
      trim: true,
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
    authorizedPersonName: {
      type: String,
      required: true,
      trim: true,
    },

    authorizedPersonEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    authorizedPersonPhone: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    services: {
      type: [String],
      enum: [
        "Blood Collection",
        "Blood Storage",
        "Blood Testing",
        "Blood Component Separation",
        "Blood Transfusion",
        "Emergency Blood Supply",
        "Plasma Collection",
        "Platelet Collection",
        "Mobile Blood Donation Camp",
      ],
      default: [],
    },

    bloodStatus: [
      {
        bloodGroup: {
          type: String,
          enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
        },
        status: {
          type: String,
          enum: ["Available", "Low", "Unavailable"],
          default: "Available",
        },
      },
    ],
    
    terms: {
      type: Boolean,
      required: true,
      default: false,
    },

    isVarified: {
      type: Boolean,
      default: false,
    },
    otp: {
      type: String,
    },
    otpExpiry: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("BloodBank", bloodBankSchema);
