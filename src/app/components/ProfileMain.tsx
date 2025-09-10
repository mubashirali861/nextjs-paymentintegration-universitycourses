"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface DegreeInfo {
  university: string;
  lastdayapply: string;
  subjects: string[];
}

interface Degree {
  degree: string;
}

// Static related subjects data
const degreeData: Record<string, DegreeInfo> = {
  BSCS: {
    university: "Punjab University",
    lastdayapply: "2025-09-15",
    subjects: [
      "Artificial Intelligence",
      "Data Science",
      "Web Development",
      "Database Systems",
    ],
  },
  BSIT: {
    university: "NUST",
    lastdayapply: "2025-09-20",
    subjects: [
      "Networking",
      "Cyber Security",
      "Cloud Computing",
      "Database Management",
    ],
  },
  BFA: {
    university: "Lahore College of Arts",
    lastdayapply: "2025-09-18",
    subjects: [
      "Financial Accounting",
      "Auditing",
      "Corporate Finance",
      "Taxation",
    ],
  },
  BBA: {
    university: "IBA Karachi",
    lastdayapply: "2025-09-22",
    subjects: [
      "Marketing",
      "Human Resource Management",
      "Finance",
      "Entrepreneurship",
    ],
  },
  BA: {
    university: "Karachi University",
    lastdayapply: "2025-09-25",
    subjects: ["Economics", "Political Science", "Psychology", "Sociology"],
  },
  BSCE: {
    university: "FAST University",
    lastdayapply: "2025-09-30",
    subjects: [
      "Computer Architecture",
      "Embedded Systems",
      "VLSI Design",
      "Operating Systems",
    ],
  },
  BSC: {
    university: "GC University Lahore",
    lastdayapply: "2025-09-28",
    subjects: [
      "Organic Chemistry",
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Biochemistry",
    ],
  },
  "B.Ed.": {
    university: "University of Education Lahore",
    lastdayapply: "2025-09-27",
    subjects: [
      "Educational Psychology",
      "Teaching Methods",
      "Curriculum Development",
      "Classroom Management",
    ],
  },
  MBBS: {
    university: "King Edward Medical University",
    lastdayapply: "2025-10-05",
    subjects: ["Anatomy", "Physiology", "Pathology", "Surgery"],
  },
  LLB: {
    university: "Quaid-e-Azam University",
    lastdayapply: "2025-09-29",
    subjects: [
      "Constitutional Law",
      "Criminal Law",
      "Contract Law",
      "Family Law",
    ],
  },
  "B.phil": {
    university: "Forman Christian College",
    lastdayapply: "2025-10-02",
    subjects: ["Philosophy of Mind", "Ethics", "Logic", "Metaphysics"],
  },
  MBA: {
    university: "LUMS",
    lastdayapply: "2025-10-10",
    subjects: [
      "Business Strategy",
      "Operations",
      "International Business",
      "Organizational Behavior",
    ],
  },
  "B.Tech": {
    university: "UET Lahore",
    lastdayapply: "2025-10-07",
    subjects: [
      "Mechanical Engineering",
      "Civil Engineering",
      "Electrical Engineering",
      "Electronics",
    ],
  },
  ADP: {
    university: "Virtual University",
    lastdayapply: "2025-10-01",
    subjects: ["Computer Basics", "Mathematics", "Business Studies"],
  },
};

const ProfileMain = () => {
  const [degrees, setDegrees] = useState<Degree[]>([]);

  useEffect(() => {
    const fetchDegrees = async () => {
      try {
        const res = await fetch("/api/save-courses");
        const data = await res.json();
        if (res.ok) {
          setDegrees(data.degrees);
        }
      } catch (error) {
        console.error("Error fetching degrees:", error);
      }
    };
    fetchDegrees();
  }, []);

  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/signin");
    }
  });
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-10 tracking-tight">
          🏠 Home Page
        </h1>

        {degrees.length > 0 ? (
          degrees.map((deg, idx) => {
            const info = degreeData[deg.degree]; // match DB degree with our static data
            return (
              <div
                key={idx}
                className="mb-10 p-8 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 text-left"
              >
                <p className="text-2xl font-semibold text-gray-900 mb-2">
                  🎓 Selected Degree:{" "}
                  <span className="text-amber-600 font-bold">{deg.degree}</span>
                </p>

                <p className="text-lg text-gray-800 mb-2">
                  🏛️ University:{" "}
                  <span className="font-semibold text-blue-600">
                    {info?.university || "Not Available"}
                  </span>
                </p>

                <p className="text-lg text-gray-800 mb-6">
                  📅 Last Date to Apply:{" "}
                  <span className="font-semibold text-red-600">
                    {info?.lastdayapply || "N/A"}
                  </span>
                </p>

                <h2 className="text-xl font-bold text-gray-700 mb-4">
                  📚 Related Subjects
                </h2>
                <ul className="grid grid-cols-2 gap-4">
                  {info?.subjects?.map((subj, i) => (
                    <li
                      key={i}
                      className="px-4 py-2 border border-gray-300 rounded-xl text-gray-700 font-medium hover:border-amber-400 hover:text-amber-600 transition-all duration-300"
                    >
                      {subj}
                    </li>
                  )) || (
                    <li className="text-gray-500 italic">
                      No related subjects found
                    </li>
                  )}
                </ul>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 italic text-lg">
            No degree selected yet.
          </p>
        )}
      </div>
    </main>
  );
};

export default ProfileMain;
