import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connection } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";

export async function POST(req: Request) {
  try {
    // Ensure DB connection
    await connection();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: true, message: "All fields are required" },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: true, message: "Invalid credentials" },
        { status: 400 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: true, message: "Invalid credentials" },
        { status: 400 }
      );
    }

    // ✅ Safeguard for missing secret
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }

    const accessToken = jwt.sign({ userId: user._id }, secret, {
      expiresIn: "72h",
    });

    return NextResponse.json({
      error: false,
      message: "Login Successful",
      user: { fullName: user.fullName, email: user.email },
      accessToken,
    });
  } catch (error: any) {
    // Debug-friendly response (temporarily show actual error)
    console.error("Login API error:", error);

    return NextResponse.json(
      {
        error: true,
        message: error?.message || "Internal server error",
        stack: error?.stack, // include stack for clarity while debugging
      },
      { status: 500 }
    );
  }
}
