/**
 * emailSender.ts
 * ------------------------------------------------------
 * Utility function that sends emails using Nodemailer.
 * Uses Ethereal SMTP – perfect for testing because:
 *   ✔ No real email is sent
 *   ✔ Provides a preview URL to view email content
 */

// @ts-ignore
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.ethereal.email",
  port: 587,
  auth: {
    user: "your_ethereal_username",
    pass: "your_ethereal_password",
  },
});

/**
 * Sends an email.
 * @param to Receiver email address
 * @param subject Email subject
 * @param body Email body
 */
export default async function sendEmail(
  to: string,
  subject: string,
  body: string
) {
  const info = await transporter.sendMail({
    from: '"Email Scheduler" <no-reply@example.com>',
    to,
    subject,
    text: body,
  });

  console.log("📩 Email sent (Ethereal Preview):", nodemailer.getTestMessageUrl(info));

  return info;
}
