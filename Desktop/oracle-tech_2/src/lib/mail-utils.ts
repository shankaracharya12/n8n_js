
import nodemailer from "nodemailer";

export async function sendOTPEmail(email: string, otp: string): Promise<boolean> {
  // In a real production app, these should be environment variables
  // process.env.GMAIL_USER
  // process.env.GMAIL_APP_PASSWORD
  
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn("---------------------------------------------------");
    console.warn("MISSING GMAIL CREDENTIALS");
    console.warn(`Simulating email to ${email}`);
    console.warn(`OTP Code: ${otp}`);
    console.warn("Please add GMAIL_USER and GMAIL_APP_PASSWORD to your environment or .env file to send real emails.");
    console.warn("---------------------------------------------------");
    return true; // Return true to simulate success in dev
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass,
    },
  });

  const mailOptions = {
    from: `"Oracle Tech Admin" <${user}>`,
    to: email,
    subject: "Your Password Reset OTP",
    text: `Your OTP for password reset is: ${otp}. It expires in 10 minutes.`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ef4444;">Oracle Tech</h2>
        <p>You requested a password reset for your admin account.</p>
        <p>Your One-Time Password (OTP) is:</p>
        <div style="background-color: #f3f4f6; padding: 16px; border-radius: 8px; text-align: center; font-size: 24px; letter-spacing: 4px; font-weight: bold; color: #1f2937;">
          ${otp}
        </div>
        <p style="margin-top: 20px; font-size: 14px; color: #6b7280;">This code will expire in 10 minutes.</p>
        <p style="font-size: 14px; color: #6b7280;">If you didn't request this, please ignore this email.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`OTP email sent to ${email}`);
    return true;
  } catch (error) {
    console.error("Error sending email:", error);
    return false;
  }
}
