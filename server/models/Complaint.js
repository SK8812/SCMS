const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      required: true,
      unique: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Electrical",
        "Water",
        "Road",
        "Garbage",
        "Street Light",
        "Drainage",
        "Maintenance",
        "Others",
      ],
    },

    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },

    department: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      required: true,
    },

    latitude: {
      type: Number,
      default: null,
    },

    longitude: {
      type: Number,
      default: null,
    },

    evidence: [
      {
        fileName: {
          type: String,
          required: true,
        },

        fileType: {
          type: String,
          required: true,
        },

        filePath: {
          type: String,
          required: true,
        },

        fileUrl: {
          type: String,
          default: "",
        },

        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // AI Fields
    aiCategory: {
      type: String,
      default: "",
    },

    aiPriority: {
      type: String,
      default: "",
    },

    aiDepartment: {
      type: String,
      default: "",
    },

    // Assignment Fields
    assignedTo: {
      type: String,
      default: "",
    },

    assignedEmail: {
      type: String,
      default: "",
    },

    assignedDate: {
      type: Date,
      default: null,
    },

    // NEW FIELD (Module 17)
    dueDate: {
      type: Date,
      default: null,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Assigned",
        "In Progress",
        "Resolved",
        "Rejected",
      ],
      default: "Pending",
    },

    remarks: {
      type: String,
      default: "",
    },

    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Complaint", complaintSchema);