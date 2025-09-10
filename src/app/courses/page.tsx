"use client";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Coursespage = () => {
  const [selectedCourse, setSelectedCourse] = useState("");
  const degree = [
    { value: "BSCS", degree: "Bachelor of Computer Science" },
    { value: "BSIT", degree: "Bachelor of Information Technology" },
    { value: "BFA", degree: "Bachelor of Finance Accounting" },
    { value: "BBA", degree: "Bachelor of Business Administration" },
    { value: "BA", degree: "Bachelor of Arts" },
    { value: "BSCE", degree: "Bachelor of Computer Engineering" },
    { value: "BSC", degree: "Bachelor of Chemistry" },
    { value: "B.Ed.", degree: "Bachelor of education" },
    { value: "MBBS", degree: "Bachelor of Medicine and Bachelor of Surgery" },
    { value: "LLB", degree: "Bachelor of Legislative Law" },
    { value: "B.phil", degree: "Bachelor of philosophy" },
    { value: "MBA", degree: "Master of Business Administration" },
    { value: "B.Tech", degree: "Bachelor of Technology" },
    { value: "ADP", degree: "Associate Degree Program" },
  ];

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (!selectedCourse) {
      toast.error("Please select a degree!");
      return;
    }

    try {
      const res = await fetch("/api/save-courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ degree: selectedCourse }),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("🎉 " + data.message);
      } else {
        toast.error("❌ " + data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("🚨 Something went wrong!");
    }
  };
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/signin");
    }
  }, [router]);

  return (
    <>
      <nav className="h-14 w-full bg-gradient-to-r from-amber-500 to-orange-600 shadow-md">
        <div className="flex justify-between ml-4">
          <h1 className="font-extrabold text-lg tracking-wide text-white drop-shadow-lg pt-2">
            <Link href="/"> 🎓 Courses Section</Link>
          </h1>
          <ul className="flex gap-10 pt-3 mr-5">
            <li className="font-extrabold cursor-pointer">
              <Link href="/">Home</Link>
            </li>
            <li className="font-extrabold cursor-pointer">
              <Link href="/degrees">Available Course</Link>
            </li>
          </ul>
        </div>
      </nav>

      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 p-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg text-center transform transition-all hover:scale-[1.02] duration-300">
          <h1 className="text-2xl font-bold text-red-600 mb-6">
            Select Your Degree
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6 text-black">
            <div className="text-left">
              <label className="block mb-2 text-red-700 font-semibold">
                Choose Subject*
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-amber-500 transition duration-200"
              >
                <option value="" className="text-center">
                  --- SELECT DEGREE ---
                </option>
                {degree.map((deg, index) => (
                  <option key={index} value={deg.value}>
                    {deg.degree}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl shadow-md transition duration-200"
            >
              Save Selection
            </button>
          </form>
        </div>
      </main>
    </>
  );
};

export default Coursespage;
