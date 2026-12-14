import express from "express";
import {
  createContactInquiry,
  createJobApplication,
  getContactInquiries,
  updateContactInquiry,
  getJobApplications,
  getSubmissionSummary,
  updateJobApplication,
} from "../controller/submission.controller.js";
import { authenticate, authorize } from "../middleware/auth.middleware.js";
import { rateLimit } from "../middleware/rateLimit.middleware.js";

const router = express.Router();

const publicFormLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });

router.post("/contact", publicFormLimit, createContactInquiry);
router.post("/applications", publicFormLimit, createJobApplication);

router.use(authenticate, authorize("admin", "superadmin", "ceo"));
router.get("/summary", getSubmissionSummary);
router.get("/contact", getContactInquiries);
router.patch("/contact/:id", updateContactInquiry);
router.get("/inquiries", getContactInquiries);
router.patch("/inquiries/:id", updateContactInquiry);
router.get("/applications", getJobApplications);
router.patch("/applications/:id", updateJobApplication);

export default router;
