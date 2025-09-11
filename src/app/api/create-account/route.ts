import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connection } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";

export async function POST(req: Request) {
  try {
    await connection();

    const { fullName, email, password } = await req.json();

    if (!fullName || !email || !password) {
      return NextResponse.json(
        { error: true, message: "All fields are required" },
        { status: 400 }
      );
    }

    const isUser = await User.findOne({ email });
    if (isUser) {
      return NextResponse.json(
        { error: true, message: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }

    const accessToken = jwt.sign({ userId: user._id }, secret, {
      expiresIn: "48h",
    });

    return NextResponse.json(
      {
        error: false,
        user: { fullName: user.fullName, email: user.email },
        accessToken,
        message: "Registration successful",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup API error:", error);

    const message =
      error instanceof Error ? error.message : "Internal server error";

    return NextResponse.json({ error: true, message }, { status: 500 });
  }
}
