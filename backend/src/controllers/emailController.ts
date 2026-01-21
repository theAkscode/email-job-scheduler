/** 
 * This file contains controoler functions that handles :
 * -> Scheduling emails
 * ->listing scheduled emails
 * -> listing sent emails
 * These functions are connected to routes in emailRoutes.ts and interact with BUllMQ queue + prisma db
 */

import { Request, Response } from "express";
import emailQueue from "../queues/emailQueue";
import prisma from "../config/db";

// Function to schedule a new email
export const scheduleEmail = async (req: Request, res: Response) => {
    try {
        const { subject, body, emails, startTime, delayBetween = 0, hourlyLimit = 100 } =
         req.body;
        
        //basic validation
        if(!subject || !body || !emails || !startTime) {
            return res.status(400).json({ message: "Missing required fields"});
        }
        // validate emails is an array
        if(!Array.isArray(emails) || emails.length === 0 ) {
            return res.status(400).json({message: "Invalid email List"});
        }
        
        const scheduledTime = new Date(startTime).getTime();
        const now = Date.now();
        const baseDelay = scheduledTime - now;
        
        //store each scheduled email in db + queue
        for(let i = 0; i< emails.length;i++) {
            const email = emails[i];
            
            // Calculate delay for this email based on delayBetween
            const emailDelay = Math.max(0, baseDelay + (i * delayBetween * 1000));

            //store in DB as scheduled
            const scheduled = await prisma.emailSchedule.create({
                data:{
                    email,
                    subject,
                    body,
                    status: "scheduled",
                    scheduledAt: new Date(scheduledTime + (i * delayBetween * 1000)),
                    delayBetween,
                    hourlyLimit,
                },
            });
            
            // Add job to BullMQ queue with delay
            await emailQueue.add(
                "send-email",
                {
                    id: scheduled.id,
                    email,
                    subject,
                    body,
                    delayBetween,
                    hourlyLimit,
                },
                {
                    delay: emailDelay,
                    removeOnComplete: true,
                    removeOnFail: false,
                }
            );
        }
         return res.json({ message: `Emails scheduled successfully for ${emails.length} recipients` });




    }  catch (error: any) {
    console.error("Error scheduling email:", error);
    return res.status(500).json({ message: "Internal server error" });
    }
};

// Function to get all scheduled emails
export const getScheduledEmails = async (req: Request, res: Response) => {
  try {
    const data = await prisma.emailSchedule.findMany({
      where: { status: "scheduled" },
      orderBy: { scheduledAt: "asc" },
    });

    return res.json(data);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch scheduled emails" });
  }
};
// Function to get all sent emails
export const getSentEmails = async (req: Request, res: Response) => {
  try {
    const data = await prisma.emailSchedule.findMany({
      where: { status: "sent" },
      orderBy: { createdAt: "desc" },
    });

    return res.json(data);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch sent emails" });
  }
};