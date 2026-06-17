import { Outlet } from "react-router-dom";
import Breadcrumb from "./Breadcrumb";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1c1a27] flex justify-center py-12 px-8">
      <div className="w-full max-w-5xl bg-[#e9ecef] flex flex-col items-center py-20">
        <h1 className="text-4xl text-[#2E4053] font-bold mb-10 tracking-wide">
          My Breadcrumb Component 🍞
        </h1>
        <Breadcrumb />
        <div className="mt-16 text-[#2E4053]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
