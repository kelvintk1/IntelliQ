"use client";

import {useState} from "react";
import SideBar from "./components/sideBar";

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [expanded, setExpanded] = useState(true);

    return (
        <div className="w-screen h-screen flex flex-row">
            {/* SideBar */}
            <div className="flex flex-1 overflow-hidden">
                <SideBar expanded={expanded} setExpanded={setExpanded} />
            </div>
            {/* Main Content */}
            <main className={`transition-all duration-300 flex-1 p-6`}>
                {children}
            </main>
        </div>
    )
}