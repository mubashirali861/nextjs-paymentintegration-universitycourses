import { getInitials } from "@/helpers/getInitials";
import Link from "next/link";

interface UserInfo {
  fullName: string;
  email: string;
}

interface ProfileInfoProps {
  userInfo: UserInfo;
  handleLogout: () => void;
}

const ProfileInfo = ({ userInfo, handleLogout }: ProfileInfoProps) => {
  if (!userInfo) return null;
  return (
    userInfo && (
      <div className="flex items-center gap-3">
        <button className="bg-cyan-300  p-2 text-white rounded-md cursor-pointer hover:bg-cyan-600">
          <Link href="/checkout" className="text-white">
            Checkout
          </Link>
        </button>
        <button className="bg-cyan-300 p-2 text-white rounded-md cursor-pointer hover:bg-cyan-600">
          <Link href="/courses" className="text-white">
            Courses
          </Link>
        </button>
        <button className="bg-cyan-300 p-2 text-white rounded-md cursor-pointer hover:bg-cyan-600">
          <Link href="/degrees" className="text-white">
            Available Degrees
          </Link>
        </button>
        <button className="bg-cyan-300 p-2 text-white rounded-md cursor-pointer hover:bg-cyan-600">
          <Link href="/course-search" className="text-white">
            Search Course
          </Link>
        </button>
        <button className="bg-cyan-300  p-2 text-white rounded-md cursor-pointer hover:bg-cyan-600">
          <Link href="/dropdown" className="text-white">
            Checkbox
          </Link>
        </button>
        <div className="w-12 h-12 flex items-center justify-center rounded-full text-slate-950 font-medium bg-slate-100 ">
          {getInitials(userInfo.fullName)}
        </div>

        <div className="">
          <p className="text-sm font-medium  text-gray-800">
            {userInfo.fullName}
          </p>
          <button
            className="cursor-pointer text-sm text-slate-700 underline hover:text-cyan-600"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    )
  );
};
export default ProfileInfo;
