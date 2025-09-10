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
  // Add the properties you expect for the user profile
  fullName: string;
  email: string;
  // Add more fields as needed
}

export default function Profile() {
  const [user, setUser] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);
  const [isToken, setIsToken] = useState<string | null>(null);
  const router = useRouter();

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("token"); // remove token
      setUser(null); // clear user state
      toast.success("✅ You have logged out successfully!");
    } else {
      toast("Logout cancelled", {
        icon: "❌",
      });
    }
  };

  useEffect(() => {
    async function fetchProfile() {
      const token = localStorage.getItem("token");
      // if (!token) {
      //   setLoading(false);
      //   // router.push("/signin");
      //   return;
      // }
      try {
        const res = await axios.get("/api/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
      } catch {
        localStorage.removeItem("token");
        // router.push("/signin");
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [router]);
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsToken(token);

    if (!token) {
      setLoading(false);
      // router.push("/signin");
      return;
    }
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <div className="bg-white flex items-center justify-between px-6 py-2 drop-shadow sticky top-0 z-10 bg-gradient-to-r from-cyan-200 to-white">
        <h1 className="h-9 text-gray-700 font-extrabold text-shadow-black">
          TESTING NEXTJS
        </h1>
        {user ? (
          <div>
            {isToken && (
              <ProfileInfo userInfo={user} handleLogout={handleLogout} />
            )}
          </div>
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
        <div>{isToken && <MainProfilepage />}</div>
      ) : (
        <div className="text-gray-800">NONE HOME PROFILE</div>
      )}
    </div>
  );
}
