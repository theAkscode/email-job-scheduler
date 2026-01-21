/**
 * This file creates a BullMQ queue for all email jobs 
 * It will be added for delayed sending
 */

import { Queue } from "bullmq";
import { redis } from "../config/redis"; // redis connection

// Create the queue
const emailQueue = new Queue("email-queue", {
  connection: redis,
});

export default emailQueue;