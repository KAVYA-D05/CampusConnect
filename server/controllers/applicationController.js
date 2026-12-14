
import mongoose from "mongoose";
import Application from "../models/Application.js";

// Validate application input
const validateApplication = (data) => {
  const errors = [];

  if (!data.companyName || !data.companyName.trim()) {
    errors.push("Company name is required");
  }

  if (!data.role || !data.role.trim()) {
    errors.push("Job role is required");
  }

  if (
    data.salary !== undefined &&
    (data.salary === "" ||
      !Number.isFinite(Number(data.salary)) ||
      Number(data.salary) < 0)
  ) {
    errors.push("Salary must be a valid non-negative number");
  }

  const validJobTypes = ["Internship", "Full-time", "Part-time"];

  if (
    data.jobType !== undefined &&
    !validJobTypes.includes(data.jobType)
  ) {
    errors.push("Invalid job type");
  }

  const validStatuses = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
  ];

  if (
    data.status !== undefined &&
    !validStatuses.includes(data.status)
  ) {
    errors.push("Invalid application status");
  }

  return errors;
};

// CREATE application
export const createApplication = async (req, res) => {
  try {
    const errors = validateApplication(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors
      });
    }

    const application = await Application.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Application added successfully",
      data: application
    });

  } catch (error) {
    console.error("Create error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add application"
    });
  }
};

// GET all applications
export const getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({
      createdAt: -1
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });

  } catch (error) {
    console.error("Fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch applications"
    });
  }
};

// UPDATE application
export const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const errors = validateApplication(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors
      });
    }

    const application = await Application.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: application
    });

  } catch (error) {
    console.error("Update error:", error);

    return res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// DELETE application
export const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });

  } catch (error) {
    console.error("Delete error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete application"
    });
  }
};
