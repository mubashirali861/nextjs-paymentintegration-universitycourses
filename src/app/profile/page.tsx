// app/profile/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import ProfileInfo from "../components/ProfileInfo";
import Link from "next/link";
import MainProfilepage from "../main-profile/page";
import toast from "react-hot-toast";

interface ProfileType {
  fullName: string;
  email: string;
  // add more fields if needed
}

export default function Profile() {
  const [user, setUser] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      setUser(null);
      toast.success("✅ You have logged out successfully!");
      router.push("/signin");
    } else {
      toast("Logout cancelled", { icon: "❌" });
    }
  };

  useEffect(() => {
    async function fetchProfile() {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        router.push("/signin");
        return;
      }

      try {
        // if using axiosInstance with baseURL: "/api" -> use "/profile" instead
        const res = await axios.get("/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch (err) {
        console.error("Profile fetch error:", err);
        localStorage.removeItem("token");
        router.push("/signin");
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [router]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="bg-white flex items-center justify-between px-6 py-2 drop-shadow sticky top-0 z-10 bg-gradient-to-r from-cyan-200 to-white">
        <h1 className="h-9 text-gray-700 font-extrabold text-shadow-black">
          TESTING NEXTJS
        </h1>
        {user ? (
          <ProfileInfo userInfo={user} handleLogout={handleLogout} />
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/signin" className="text-blue-400 hover:text-blue-600">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Signup
            </Link>
          </div>
        )}
      </div>

      {user ? (
        <MainProfilepage />
      ) : (
        <div className="text-gray-800">NONE HOME PROFILE</div>
      )}
    </div>
  );
}
