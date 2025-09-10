"use client";

import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface Degree {
  _id: string;
  degree: string;
  fullForm: string;
  university: string;
  lastDateApply: string;
  subjects: string[];
}

export default function DegreesSidebar() {
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  // Fetch data from API
  useEffect(() => {
    fetch("/api/degrees")
      .then((res) => res.json())
      .then((data) => setDegrees(data));
  }, []);

  // Toggle checkbox
  const handleToggle = (id: string) => {
    setSelected((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/signin");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-72 p-6 border-r bg-white shadow-lg">
        <h2 className="font-bold text-lg mb-6">Degrees</h2>
        <div className="space-y-4">
          {degrees.map((deg) => (
            <div key={deg._id} className="flex items-center gap-2">
              <Checkbox
                id={deg._id}
                checked={!!selected[deg._id]}
                onCheckedChange={() => handleToggle(deg._id)}
              />
              <label
                htmlFor={deg._id}
                className="text-sm font-medium leading-none cursor-pointer"
              >
                {deg.degree} ({deg.university})
              </label>
            </div>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8 space-y-6">
        <h2 className="font-bold text-xl">Selected Degrees</h2>
        {degrees
          .filter((deg) => selected[deg._id])
          .map((deg) => (
            <Card
              key={deg._id}
              className="w-full max-w-lg shadow-md border rounded-2xl"
            >
              <CardHeader>
                <CardTitle>{deg.fullForm}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-gray-600">
                  <strong>University:</strong> {deg.university}
                </p>
                <p className="text-sm text-red-600">
                  <strong>Last Date:</strong>{" "}
                  {new Date(deg.lastDateApply).toDateString()}
                </p>
                <div>
                  <strong>Subjects:</strong>
                  <ul className="list-disc ml-6 text-sm text-gray-700">
                    {deg.subjects.map((sub, i) => (
                      <li key={i}>{sub}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
      </main>
    </div>
  );
}
