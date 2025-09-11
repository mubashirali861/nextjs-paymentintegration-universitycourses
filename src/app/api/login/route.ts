import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connection } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";

export async function POST(req: Request) {
  try {
    await connection();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: true, message: "All fields are required" },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email: email });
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

    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET as string,
      { expiresIn: "72h" }
    );

    return NextResponse.json({
      error: false,
      message: "Login Successful",
      user: { fullName: user.fullName, email: user.email },
      accessToken,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: true, message: "Internal server error" },
      { status: 500 }
    );
  }
}
