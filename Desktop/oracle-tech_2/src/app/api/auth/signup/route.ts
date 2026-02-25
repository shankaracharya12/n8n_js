
import { NextResponse } from "next/server";
import { createCustomer } from "@/lib/auth-utils";

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    const result = await createCustomer(email, password, name);

    if (result.success) {
      return NextResponse.json(
        { message: "Account created successfully" },
        { status: 201 }
      );
    } else {
      return NextResponse.json(
        { error: result.error || "Failed to create account" },
        { status: 400 }
      );
    }
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
