"use client";

import { useEffect, useState } from "react";

interface Degree {
  _id: string;
  degree: string;
  fullForm: string;
  lastDateApply: string;
  university: string;
  subjects: string[];
}
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { useRouter } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

export default function DegreeSidebarSearch() {
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [search, setSearch] = useState("");
  const [matchedDegrees, setMatchedDegrees] = useState<Degree[]>([]);
  const [selectedUniversity, setSelectedUniversity] = useState<string | null>(
    null
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  // Sidebar checkboxes
  const [checkedDegreeTypes, setCheckedDegreeTypes] = useState<string[]>([]);
  // Selected degree for detail view
  const [selectedDegree, setSelectedDegree] = useState<Degree | null>(null);

  useEffect(() => {
    fetch("/api/degrees")
      .then((res) => res.json())
      .then((data) => setDegrees(data));
  }, []);

  useEffect(() => {
    let found = degrees;

    if (search.trim() !== "") {
      found = found.filter(
        (deg) =>
          deg.degree.toLowerCase().includes(search.toLowerCase()) ||
          deg.fullForm.toLowerCase().includes(search.toLowerCase()) ||
          new Date(deg.lastDateApply)
            .toLocaleDateString()
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    if (selectedUniversity) {
      found = found.filter((deg) => deg.university === selectedUniversity);
    }

    if (selectedDate) {
      found = found.filter(
        (deg) => new Date(deg.lastDateApply) >= new Date(selectedDate)
      );
    }

    if (checkedDegreeTypes.length > 0) {
      found = found.filter((deg) => checkedDegreeTypes.includes(deg.degree));
    }

    setMatchedDegrees(found);
  }, [search, degrees, selectedUniversity, selectedDate, checkedDegreeTypes]);

  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/signin");
    }
  }, [router]);

  // unique degree name for sidebar checkboxs
  const uniqueDegreeTypes = Array.from(new Set(degrees.map((d) => d.degree)));
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Search */}
      <aside className="w-80 bg-white/90 backdrop-blur-xl border-r shadow-xl p-4 flex flex-col gap-6">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Search className="w-5 h-5 text-blue-600" />
          Search Degrees
        </h2>

        {/* Search bar */}
        <Input
          type="text"
          placeholder="Search for degrees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 text-base rounded-xl border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200"
        />

        {/* Universities Dropdown */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Universities</p>
          <Select
            value={selectedUniversity || ""}
            onValueChange={(val) =>
              setSelectedUniversity(val === "all" ? null : val)
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a University" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All universities</SelectItem>
              {Array.from(new Set(degrees.map((d) => d.university))).map(
                (uni, idx) => (
                  <SelectItem key={idx} value={uni}>
                    {uni}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Date Filter */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">
            University Last Date
          </p>
          <Calendar
            mode="single"
            selected={selectedDate || undefined}
            onSelect={(date) => setSelectedDate(date ?? null)}
            className="rounded-md border shadow-sm"
          />
        </div>

        {/* Degree type with checkbox */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Degree Types</p>
          <ScrollArea className="h-[200px] border rounded-md p-3">
            <div className="space-y-3">
              {uniqueDegreeTypes.map((deg, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Checkbox
                    checked={checkedDegreeTypes.includes(deg)}
                    onCheckedChange={(checked) => {
                      setCheckedDegreeTypes((prev) =>
                        checked ? [...prev, deg] : prev.filter((d) => d !== deg)
                      );
                    }}
                  />
                  <span className="text-sm text-gray-700">{deg}</span>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Reset Filters */}
        {(selectedUniversity ||
          selectedDate ||
          checkedDegreeTypes.length > 0) && (
          <button
            onClick={() => {
              setSelectedUniversity(null);
              setSelectedDate(null);
              setCheckedDegreeTypes([]);
              setSelectedDegree(null);
            }}
            className="text-xs text-red-600 hover:underline"
          >
            Clear Filters
          </button>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">
          🎓 Explore Degrees
        </h1>

        {/* show selected degree types */}
        {selectedDegree ? (
          <div className="flex justify-center">
            <Card className="w-full max-w-lg hover:shadow-2xl transition-shadow rounded-2xl border border-gray-200 bg-white/90 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-blue-700">
                  {selectedDegree.fullForm}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>University:</strong> {selectedDegree.university}
                </p>
                <p className="text-sm text-red-600 font-medium mb-4">
                  Last Date:{" "}
                  {new Date(selectedDegree.lastDateApply).toLocaleDateString()}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedDegree.subjects.map((sub: string, i: number) => (
                    <Badge
                      key={i}
                      variant="outline"
                      className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border-blue-300 rounded-xl shadow-sm"
                    >
                      {sub}
                    </Badge>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedDegree(null)}
                  className="mt-6 px-4 py-2 text-sm bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
                >
                  Back to list
                </button>
              </CardContent>
            </Card>
          </div>
        ) : matchedDegrees.length === 0 ? (
          <div className="text-gray-500 text-center mt-20 text-lg">
            No results found.Try Searching, select a university, or pick a
            different date.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedDegrees.map((deg) => (
              <Card
                key={deg._id}
                onClick={() => setSelectedDegree(deg)}
                className="cursor-pointer hover:shadow-xl transition-shadow rounded-2xl border border-gray-200 bg-white hover:bg-blue-50"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-blue-700">
                    {deg.fullForm}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600">
                    <strong>University:</strong> {deg.university}
                  </p>
                  <p className="text-sm text-red-600 font-medium mt-1">
                    Last Date:
                    {new Date(deg.lastDateApply).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
