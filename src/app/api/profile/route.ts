// app/api/profile/route.ts
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connection } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";

export async function GET(req: Request) {
  await connection();

  const authHeader = req.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) {
    return NextResponse.json({ message: "No token provided" }, { status: 401 });
  }

  try {
    const { userId } = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string;
    };
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (err) {
    return NextResponse.json(
      { message: "Invalid or expired token", error: err },
      { status: 401 }
    );
  }
}
