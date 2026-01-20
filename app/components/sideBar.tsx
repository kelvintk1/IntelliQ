"use client";
import Image from "next/image";
import { useState } from "react";

const navItems = [
  { id: "dashBoard", label: "Dashboard", icon: "/Brochure.svg" },
  { id: "courses", label: "Courses", icon: "/Copybook.png" },
  { id: "studySession", label: "Study Session", icon: "/Play.png" },
  { id: "aiTutor", label: "AI Tutor", icon: "/Artificial Intelligence Brain.png" },
  { id: "addLecture", label: "Add Lecture", icon: "/Upload to Cloud.png" },
  { id: "studyPlan", label: "Study Plan", icon: "/Calendar.png" },
];

export default function SideBar() {
  const [expanded, setExpanded] = useState(true);
  const [active, setActive] = useState("dashBoard");

  return (
    <aside
      className={`h-full flex flex-col justify-between border-r-2 border-[#CA664180] transition-all duration-300
      ${expanded ? "w-58" : "w-24"}`}
    >
    <div className="">
      {/* LOGO */}
      <div
        className={`flex items-center gap-6 justify-start px-6 py-4 transition-all duration-300`}
      >
        <span className="shrink-0 p-2">
          <Image src="/logo.png" alt="logo" width={30} height={30} />
        </span>

        <div
          className={`overflow-hidden transition-all duration-300
          ${expanded ? "max-w-[200px]" : "max-w-0"}`}
        >
          <span
            className={`block text-2xl font-bold whitespace-nowrap transition-all duration-300
            ${expanded ? "opacity-100 translate-x-0 delay-150" : "opacity-0 -translate-x-4"}`}
          >
            IntelliQ
          </span>
        </div>
      </div>

      {/* EXPAND / COLLAPSE */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center px-6 py-4 cursor-pointer hover:scale-110 transition-transform"
      >
        <Image
          src="/collapse.png"
          alt="collapse"
          width={30}
          height={30}
          className={`transition-transform duration-300
          ${expanded ? "rotate-0" : "rotate-180"}`}
        />
      </button>
    </div>
      {/* NAV ITEMS */}
      <nav className="flex flex-col mt-4">
        {navItems.map((item) => {
          const isActive = active === item.id;

          return (
            <div
              key={item.id}
              onClick={() => setActive(item.id)}
              className="flex items-center px-6 gap-4 cursor-pointer hover:scale-105 transition-all"
            >
              <span
                className={`shrink-0 p-2 rounded-2xl
                ${isActive ? "bg-[#CA6641]" : ""}`}
              >
                <Image src={item.icon} alt={item.label} width={25} height={25} />
              </span>

              <div
                className={`overflow-hidden transition-all duration-300
                ${expanded ? "max-w-[200px]" : "max-w-0"}`}
              >
                <span
                  className={`block whitespace-nowrap transition-all duration-200 ${isActive ? "font-semibold" : ""}
                  ${expanded ? "opacity-100 translate-x-0 delay-150" : "opacity-0 -translate-x-4"}`}
                >
                  {item.label}
                </span>
              </div>
            </div>
          );
        })}
      </nav>

      {/* BOTTOM SECTION */}
      <div className="mt-9 flex flex-col ">
        {/* SETTINGS */}
        <div
          onClick={() => setActive("settings")}
          className="flex items-center gap-6 mt-3 px-6 py-2 cursor-pointer hover:scale-105 transition-all"
        >
          <span
            className={`shrink-0 p-2 rounded-2xl
            ${active === "settings" ? "bg-[#CA6641]" : "bg-white"}`}
          >
            <Image src="/Settings.png" alt="settings" width={25} height={25} />
          </span>

          <div
            className={`overflow-hidden transition-all duration-300
            ${expanded ? "max-w-[200px]" : "max-w-0"}`}
          >
            <span
              className={`block font-semibold whitespace-nowrap transition-all duration-300
              ${expanded ? "opacity-100 translate-x-0 delay-150" : "opacity-0 -translate-x-4"}`}
            >
              Settings
            </span>
          </div>
        </div>

        {/* PROFILE */}
        <div 
        onClick={() => setActive('profile')}
        className="flex items-center gap-6 px-6 py-2 cursor-pointer hover:scale-105 transition-all">
          <span className="shrink-0">
            <Image
              src="/profilepic.jpg"
              alt="profile"
              width={40}
              height={40}
              className={`rounded-full ${active === "profile" ? "border-2 border-[#CA6641]" : ""}`}
            />
          </span>

          <div
            className={`overflow-hidden transition-all duration-300
            ${expanded ? "max-w-[200px]" : "max-w-0"}`}
          >
            <span
              className={`block font-semibold whitespace-nowrap transition-all duration-300
              ${expanded ? "opacity-100 translate-x-0 delay-150" : "opacity-0 -translate-x-4"}`}
            >
              Profile
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
