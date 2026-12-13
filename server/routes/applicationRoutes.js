
import express from "express";

import {
  createApplication,
  getApplications
} from "../controllers/applicationController.js";

const router = express.Router();

// POST: Add new application
router.post("/", createApplication);

// GET: Get all applications
router.get("/", getApplications);

export default router;

