
import { NextResponse } from "next/server";
import { verifyOTP, updatePassword } from "@/lib/auth-utils";

export async function POST(request: Request) {
  try {
    const { email, otp, newPassword } = await request.json();

    if (!email || !otp || !newPassword) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const isOtpValid = verifyOTP(email, otp);

    if (!isOtpValid) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 }
      );
    }

    const updated = await updatePassword(email, newPassword);

    if (updated) {
      return NextResponse.json(
        { success: true, message: "Password updated successfully" },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { error: "Failed to update password" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Reset password error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
