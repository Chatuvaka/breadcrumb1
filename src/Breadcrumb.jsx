import { Link } from "react-router-dom";

export default function Breadcrumb() {
  return (
    <div className="bg-white px-8 py-2 w-full max-w-2xl flex justify-center">
      <ul className="flex gap-6 text-xl font-bold text-[#2E4053] items-center">
        <Link
          to={"home"}
          className="cursor-pointer hover:bg-[#E8DAEF] px-4 py-3 rounded-md transition-all duration-300"
        >
          Home
        </Link>
        <span className="text-2xl font-bold">/</span>
        <Link
          to={"products"}
          className="cursor-pointer hover:bg-[#E8DAEF] px-4 py-3 rounded-md transition-all duration-300"
        >
          Products
        </Link>
        <span className="text-2xl font-bold">/</span>
        <Link
          to={"about"}
          className="cursor-pointer hover:bg-[#E8DAEF] px-4 py-3 rounded-md transition-all duration-300"
        >
          About
        </Link>
        <span className="text-2xl font-bold">/</span>
        <Link
          to={"faq"}
          className="cursor-pointer hover:bg-[#E8DAEF] px-4 py-3 rounded-md transition-all duration-300"
        >
          FAQ
        </Link>
      </ul>
    </div>
  );
}
