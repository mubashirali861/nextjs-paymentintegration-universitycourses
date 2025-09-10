import { NextResponse } from "next/server";
import { connection } from "@/dbConfig/dbConfig";
import Degree from "@/models/coursesModel";

export async function POST(req: Request) {
  try {
    const { degree } = await req.json();

    if (!degree) {
      return NextResponse.json(
        { message: "Degree is required" },
        {
          status: 400,
        }
      );
    }
    await connection();

    const lastdayapply = new Date("2025-08-12");
    const university = "University of Information Technology";

    const newDegree = new Degree({ degree,lastdayapply,university });
    await newDegree.save();

    return NextResponse.json(
      { message: "Degree saved successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error in saving degree" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connection();
    const degrees = await Degree.find().lean();

    return NextResponse.json({ degrees }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Error fetching degrees" },
      { status: 500 }
    );
  }
}
