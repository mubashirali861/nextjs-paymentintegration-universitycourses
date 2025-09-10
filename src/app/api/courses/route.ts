import { connection } from "@/dbConfig/dbConfig";
import Degree from "@/models/coursesModel";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  await connection();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const q = searchParams.get("q");
  const university = searchParams.get("university");
  const lastDate = searchParams.get("lastDate");
  const checkedDegreeTypes = searchParams.get("checkeddegreetypes");

  // If detail by id
  if (id) {
    try {
      const degree = await Degree.findById(id);
      if (!degree) {
        return NextResponse.json(
          { error: "Degree not found" },
          { status: 404 }
        );
      }
      return NextResponse.json(degree);
    } catch {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }
  }

  // Filters
  const filter: Record<string, unknown> = {};

  if (q) {
    filter.$or = [
      { degree: { $regex: q, $options: "i" } },
      { fullForm: { $regex: q, $options: "i" } },
    ];
  }

  if (university) {
    filter.university = university;
  }

  if (lastDate) {
    const filterDate = new Date(lastDate);
    filter.lastDateApply = { $gte: filterDate };
  }

  if (checkedDegreeTypes) {
    const typesArray = checkedDegreeTypes.split(",");
    filter.degree = { $in: typesArray };
  }

  const degrees = await Degree.find(filter).limit(100);

  return NextResponse.json(degrees);
}
