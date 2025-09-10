"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Degree {
  _id: string;
  degree: string;
  // add other fields as needed
}

export default function DegreesPage() {
  const [degrees, setDegrees] = useState<Degree[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const fetchDegrees = async () => {
      try {
        const res = await fetch("/api/degrees");
        if (!res.ok) throw new Error("Failed to fetch degrees");
        const data = await res.json();
        setDegrees(data);
        toast.success("Degrees loaded successfully 🎉");
      } catch {
        toast.error("Error Fetching Error ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchDegrees();
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/signin");
    } else {
      setLoading(false);
    }
  }, [router]);

  return (
    <>
      <nav className="h-14 w-full bg-gradient-to-br from-blue-200 to-indigo-200 shadow-md">
        <div className="flex justify-between ml-4">
          <h1 className="font-extrabold text-lg tracking-wide text-white drop-shadow-lg pt-2">
            <Link href="/" className="text-orange-600">
              {" "}
              🎓 Courses Section
            </Link>
          </h1>
          <ul className="flex gap-10 pt-3 mr-5">
            <li className="font-extrabold cursor-pointer">
              <Link href="/" className="text-orange-600">
                Home
              </Link>
            </li>
            <li className="font-extrabold cursor-pointer">
              <Link href="/degrees" className="text-orange-600">
                Available Course
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <div className="p-8 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-6">
          <h1 className="text-2xl animate-bounce font-bold text-red-600 mb-6 text-center">
            🎓 Available Degrees
          </h1>

          {loading ? (
            <p className="text-center text-gray-500">Loading degrees...</p>
          ) : degrees.length === 0 ? (
            <p className="text-center text-gray-500">No degrees found</p>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {degrees.map((deg) => (
                <li
                  key={deg._id}
                  className="p-4 rounded-xl shadow-md  text-gray-500 font-semibold text-center hover:scale-105 transition-transform"
                >
                  {deg.degree}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
