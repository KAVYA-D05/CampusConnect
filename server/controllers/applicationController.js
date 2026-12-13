
import Application from "../models/Application.js";

// CREATE application
export const createApplication = async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      message: "Application added successfully",
      data: application
    });

  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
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

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications"
    });
  }
};

