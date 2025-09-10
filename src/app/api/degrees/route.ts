import { NextResponse } from "next/server";
import { connection } from "@/dbConfig/dbConfig";
import Degree from "@/models/coursesModel";

export async function GET() {
  try {
    await connection();
    const degrees = await Degree.find({});
    return NextResponse.json(degrees);
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : typeof error === "object" && error && "message" in error
        ? (error as { message?: string }).message || "Internal server error"
        : "Internal server error";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
