
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified"
    },

    salary: {
      type: Number,
      min: [0, "Salary cannot be negative"],
      default: 0
    },

    jobType: {
      type: String,
      enum: ["Internship", "Full-time", "Part-time"],
      default: "Internship"
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Shortlisted",
        "Interview",
        "Selected",
        "Rejected"
      ],
      default: "Applied"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    deadline: {
      type: Date,
      default: null
    },

    notes: {
      type: String,
      trim: true,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Application = mongoose.model(
  "Application",
  applicationSchema
);

export default Application;
