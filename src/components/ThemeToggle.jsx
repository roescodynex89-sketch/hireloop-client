"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { HiSun, HiMoon } from "react-icons/hi";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

 
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-8 h-8"></div>;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "" : "dark")}
      className="text-white hover:text-gray-300 md:text-(--text-primary)] text-xl p-2 rounded-xl border border-white/10 md:border-transparent transition-all duration-200"
      aria-label="Toggle Theme"
    >
      {theme === "dark" ? (
        <HiSun className="text-yellow-400" />
      ) : (
        <HiMoon className="text-slate-200 md:text-slate-700" />
      )}
    </button>
  );
};

export default ThemeToggle;