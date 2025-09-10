"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, ChevronDownIcon } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

//  Type definitions
interface Degree {
  _id: string;
  degree: string;
  fullForm: string;
  university: string;
  lastDateApply: string;
  subjects: string[];
}

function DegreeExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const selectedId = searchParams.get("id");
  const initialQuery = searchParams.get("q") || "";
  const initialUniversity = searchParams.get("university");
  const initialDate = searchParams.get("lastDate");
  const initialCheckedDegrees =
    searchParams.get("checkeddegreetypes")?.split(",") || [];

  const [query, setQuery] = useState<string>(initialQuery);
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [allDegrees, setAllDegrees] = useState<Degree[]>([]); // master list for filters
  const [loading, setLoading] = useState<boolean>(false);
  const [selected, setSelected] = useState<Degree | null>(null);
  const [selectedUniversity, setSelectedUniversity] = useState<string | null>(
    initialUniversity || null
  );
  const [selectedDate, setSelectedDate] = useState<Date | null>(
    initialDate ? new Date(initialDate) : null
  );
  const [open, setOpen] = useState(false);
  const [checkedDegreeTypes, setCheckedDegreeTypes] = useState<string[]>(
    initialCheckedDegrees
  );

  // Helper: update URL params
  const setParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value) params.delete(key);
    else params.set(key, value);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Fetch list
  useEffect(() => {
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());

        const res = await fetch(`/api/courses?${params.toString()}`);
        const data: Degree[] = await res.json();
        let list = Array.isArray(data) ? data : [];

        setAllDegrees(list); // save all list for sidebar universities and checkboxes

        //Apply filters (university, date, checkedDegreeTypes)
        if (selectedUniversity) {
          list = list.filter((deg) => deg.university === selectedUniversity);
        }

        if (selectedDate) {
          list = list.filter((deg) => {
            const degDate = new Date(deg.lastDateApply);
            const selDate = new Date(selectedDate);

            degDate.setHours(0, 0, 0, 0);
            selDate.setHours(0, 0, 0, 0);

            return degDate >= selDate;
          });
        }

        if (checkedDegreeTypes.length > 0) {
          list = list.filter((deg) => checkedDegreeTypes.includes(deg.degree));
        }

        setDegrees(list);
      } catch {
        setDegrees([]);
        setAllDegrees([]);
      } finally {
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query, selectedUniversity, selectedDate, checkedDegreeTypes]);

  // Fetch detail by id
  useEffect(() => {
    if (!selectedId) {
      setSelected(null);
      return;
    }
    (async () => {
      try {
        const res = await fetch(`/api/courses?id=${selectedId}`);
        const data: Degree = await res.json();
        if (typeof data === "object" && data !== null && "error" in data) {
          setSelected(null);
        } else {
          setSelected(data);
        }
      } catch {
        setSelected(null);
      }
    })();
  }, [selectedId]);

  // Redirect if no token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/signin");
    }
  }, [router]);

  return (
    <main className="flex min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Sidebar */}
      <aside className="w-80 bg-white/90 backdrop-blur-xl border-r shadow-xl p-4 flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search degrees...."
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              setQuery(val);
              setParam("q", val || null); // sync query with URL
            }}
            className="pl-8"
          />
        </div>

        {loading && (
          <p className="flex items-center gap-2 mt-2 text-slate-500 text-sm">
            <Loader2 className="animate-spin w-4 h-4" />
            Searching...
          </p>
        )}

        {/* universities dropdown */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2 mt-3">
            Universities
          </p>
          <Select
            value={selectedUniversity || ""}
            onValueChange={(val) => {
              const uni = val === "all" ? null : val;
              setSelectedUniversity(uni);
              setParam("university", uni);
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a University" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All University</SelectItem>
              {Array.from(new Set(allDegrees.map((d) => d.university))).map(
                (uni, idx) => (
                  <SelectItem key={idx} value={uni}>
                    {uni}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Date Picker */}
        <div className="flex flex-col gap-3">
          <Label htmlFor="date" className="px-1 mt-3">
            University Last Date Apply
          </Label>
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                id="date"
                className="w-48 justify-between font-normal"
              >
                {selectedDate
                  ? selectedDate.toLocaleDateString()
                  : "Select Last Date"}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0"
              align="start"
            >
              <Calendar
                mode="single"
                selected={selectedDate || undefined}
                captionLayout="dropdown"
                onSelect={(date) => {
                  setSelectedDate(date || null);
                  setParam(
                    "lastDate",
                    date ? date.toISOString().split("T")[0] : null
                  );
                  setOpen(false);
                }}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Checkbox filter */}
        <div>
          <p className="text-sm font-medium text-gray-600 mt-3">
            Degrees Types
          </p>
          <ScrollArea className="h-[200px] border rounded-md p-3">
            <div className="space-y-3">
              {Array.from(new Set(allDegrees.map((d) => d.degree))).map(
                (deg, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <Checkbox
                      checked={checkedDegreeTypes.includes(deg)}
                      onCheckedChange={(checked) => {
                        let updated: string[];
                        if (checked) {
                          updated = [...checkedDegreeTypes, deg];
                        } else {
                          updated = checkedDegreeTypes.filter((d) => d !== deg);
                        }
                        setCheckedDegreeTypes(updated);
                        setParam(
                          "checkeddegreetypes",
                          updated.length > 0 ? updated.join(",") : null
                        );
                      }}
                    />
                    <span className="text-sm text-gray-700">{deg}</span>
                  </div>
                )
              )}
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
              setDegrees(allDegrees); // restore full list

              //  Clear all params from URL
              router.push(pathname, { scroll: false });
            }}
            className="text-xs text-red-600 hover:underline "
          >
            Clear Filters
          </button>
        )}
      </aside>

      {/* Main */}
      <section className="flex-1 overflow-y-auto bg-slate-50 p-4">
        <h1 className="text-3xl font-bold mb-6 text-gray-700">
          🎓 Explore Degrees
        </h1>

        {selected ? (
          //  Detail view
          <div className="p-8">
            <Card className="rounded-xl shadow-md border bg-white">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-slate-800">
                  {selected.fullForm}{" "}
                  <span className="text-slate-500">({selected.degree})</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 rounded-md bg-slate-100">
                    <p className="text-xs text-slate-500">University</p>
                    <p className="text-slate-800 font-medium">
                      {selected.university}
                    </p>
                  </div>
                  <div className="p-3 rounded-md bg-slate-100">
                    <p className="text-xs text-slate-500">Last Date</p>
                    <p className="text-slate-800 font-medium">
                      {selected.lastDateApply}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-slate-700 mb-2">
                    Subjects
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selected.subjects?.map((sub, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="rounded-full px-3"
                      >
                        {sub}
                      </Badge>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setParam("id", null)}
                  className="mt-4 text-sm text-indigo-600 hover:underline"
                >
                  ← Back to list
                </button>
              </CardContent>
            </Card>
          </div>
        ) : degrees.length === 0 ? (
          <div className="text-gray-500 text-center mt-20 text-lg">
            No results found. Try Searching, select a university, or pick a
            different date.
          </div>
        ) : (
          // List view
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {degrees.map((degree) => (
              <Card
                key={degree._id}
                className="cursor-pointer rounded-xl border shadow-sm hover:shadow-md transition"
                onClick={() => setParam("id", degree._id)}
              >
                <CardHeader>
                  <CardTitle className="text-lg font-semibold">
                    {degree.fullForm}{" "}
                    <span className="text-slate-500">({degree.degree})</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">
                    University: {degree.university}
                  </p>
                  <p className="text-sm text-slate-600">
                    Last Date: {degree.lastDateApply}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function DegreeExplorerPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DegreeExplorer />
    </Suspense>
  );
}
