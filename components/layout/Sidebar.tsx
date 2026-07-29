"use client";
import { navigationItems } from "@/lib/constants/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    FileText,
    Mic,
    BarChart3,
    BookOpen,
    Settings,
} from "lucide-react";

export default function Sidebar() {
    const pathname = usePathname();

    return (

        // <aside className="w-64 h-screen bg-white border-r border-gray-200 p-6">
        <aside className="w-72 h-screen bg-slate-950 text-white p-6 flex flex-col">
            {/* Logo */}
            <div className="mb-10">
                <h1 className="text-2xl font-bold text-purple-600">
                    PrepPilot AI
                </h1>
            </div>

            {/* Navigation */}
            {/* <nav className="space-y-4">
                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-purple-600">
                    <LayoutDashboard size={20} />
                    Dashboard
                </a>

                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-purple-600">
                    <FileText size={20} />
                    Resume
                </a>

                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-purple-600">
                    <Mic size={20} />
                    Mock Interview
                </a>

                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-purple-600">
                    <BarChart3 size={20} />
                    Performance
                </a>

                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-purple-600">
                    <BookOpen size={20} />
                    Resources
                </a>

                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-purple-600">
                    <Settings size={20} />
                    Settings
                </a>
            </nav> */}
            <nav className="space-y-2">
                {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        // // <a
                        // //     key={item.title}
                        // //     href={item.href}
                        // //     className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition hover:bg-purple-100 hover:text-purple-600"
                        // // >
                        <Link
                            key={item.title}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${isActive
                                    ? "bg-purple-600 text-white"
                                    : "text-slate-300 hover:bg-purple-600 hover:text-white"
                                }`}
                        >
                            <Icon size={20} />
                            <span>{item.title}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside >
    );
}