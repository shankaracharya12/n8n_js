
import { NextResponse } from "next/server";
import { saveOTP, ensureAdminInitialized } from "@/lib/auth-utils";
import { sendOTPEmail } from "@/lib/mail-utils";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Verify email matches the admin email
    // For MVP we only allow the specific admin email
    await ensureAdminInitialized();
    const dataDir = path.join(process.cwd(), "data");
    const adminFile = path.join(dataDir, "admin.json");
    const adminData = JSON.parse(fs.readFileSync(adminFile, "utf-8"));

    if (email !== adminData.email) {
       return NextResponse.json(
        { error: "Email not found" },
        { status: 404 }
      );
    }

    // Generate 6 digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Save OTP
    saveOTP(email, otp);

    // Send Email
    const emailSent = await sendOTPEmail(email, otp);

    if (emailSent) {
      return NextResponse.json({ success: true, message: "OTP sent successfully" }, { status: 200 });
    } else {
       return NextResponse.json(
        { error: "Failed to send OTP email" },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("Forgot password error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
