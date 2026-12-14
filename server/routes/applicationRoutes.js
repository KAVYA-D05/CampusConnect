
import express from "express";

import {
  createApplication,
  getApplications,
  updateApplication,
  deleteApplication
} from "../controllers/applicationController.js";

const router = express.Router();

// CREATE application
router.post("/", createApplication);

// GET all applications
router.get("/", getApplications);

// UPDATE application
router.put("/:id", updateApplication);

// DELETE application
router.delete("/:id", deleteApplication);

export default router;
