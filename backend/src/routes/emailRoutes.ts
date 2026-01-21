
/** 
 * emailRoutes.ts
 * All API endpoints for scheduling and retrieving emails 
 * 
 * These routes call functions inside the emailController 
 */

import { Router } from "express";

//Import controller functions ( we will create them next)

import {
    scheduleEmail,
    getScheduledEmails,
    getSentEmails,
} from "../controllers/emailController";

const router = Router();

/**
 * POST /api/emails/schedule
 * Schedule a new email to be sent later using the BullMQ queue
 */
router.post("/schedule", scheduleEmail);

/** 
 * GET /api/emails/scheduled
 * Return all the pending scheduled emails 
 */
router.get("/scheduled", getScheduledEmails);

/**
 * GET /api/emails/sent
 * Returns all emails that have been sent successfully.
 */
router.get("/sent", getSentEmails);

export default router;