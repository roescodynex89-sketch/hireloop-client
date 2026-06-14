"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  HiMenuAlt2, 
  HiX, 
  HiChartBar, 
  HiPlusCircle, 
  HiLogout, 
  HiHome, 
  HiOfficeBuilding, 
  HiChatAlt2 
} from "react-icons/hi";
import { authClient } from "@/lib/auth-client";

export default function RecruiterLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  
  const menuItems = [
    { name: "Dashboard", path: "/recruiter", icon: <HiChartBar className="text-xl" /> },
    { name: "Post a Job", path: "/recruiter/post-job", icon: <HiPlusCircle className="text-xl" /> },
{ name: "Jobs", path: "/recruiter/jobs", icon: <HiChatAlt2 className="text-xl" /> },

    { name: "Company", path: "/recruiter/company", icon: <HiOfficeBuilding className="text-xl" /> },
    { name: "Messages", path: "/recruiter/message", icon: <HiChatAlt2 className="text-xl" /> },
     
  ];

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => router.push("/login"),
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white flex">
      {/* --- Desktop Sidebar --- */}
      <aside className="hidden md:flex flex-col w-64 bg-[#161b26] border-r border-white/5 p-6 justify-between shrink-0">
        <div className="space-y-8">
          <div className="px-2">
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              HIRELOOP <span className="text-xs font-medium text-blue-500/80">Recruiter</span>
            </h1>
          </div>
          
          <nav className="space-y-2">
            
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-all mb-6 border border-white/5 bg-white/2"
            >
              <HiHome className="text-xl text-blue-400" />
              Back to Home
            </Link>

            <div className="text-[10px] font-bold uppercase tracking-wider text-gray-500 px-4 mb-2">
              Recruiter Menu
            </div>

            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/10"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <HiLogout className="text-xl" />
          Logout
        </button>
      </aside>

      {/* --- Mobile Sidebar Backdrop --- */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* --- Mobile Sidebar --- */}
      <aside
        className={`fixed top-0 left-0 bottom-0 w-64 bg-[#161b26] z-50 p-6 flex flex-col justify-between transition-transform duration-300 md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-8">
          <div className="flex items-center justify-between px-2">
            <h1 className="text-xl font-black tracking-wider bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
              HIRELOOP
            </h1>
            <button onClick={() => setSidebarOpen(false)} className="text-2xl text-gray-400">
              <HiX />
            </button>
          </div>

          <nav className="space-y-2">
            {/* Mobile Home Link */}
            <Link
              href="/"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm text-gray-400 hover:bg-white/5 mb-4 border border-white/5 bg-white/2"
            >
              <HiHome className="text-xl text-blue-400" />
              Back to Home
            </Link>

            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-white/5"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <HiLogout className="text-xl" />
          Logout
        </button>
      </aside>

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Navbar */}
        <header className="flex items-center justify-between px-6 py-4 bg-[#161b26] border-b border-white/5 md:hidden">
          <h1 className="text-lg font-bold tracking-wider">HIRELOOP</h1>
          <button onClick={() => setSidebarOpen(true)} className="text-2xl p-1">
            <HiMenuAlt2 />
          </button>
        </header>

        {/* Content Injector */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}