"use client";

import { motion } from "framer-motion";

export default function StatsCard({
  title,
  value,
  icon,
  description,
  trendColor = "blue",
}) {
  const colorMap = {
    blue: "border-blue-500/20 shadow-blue-600/5 text-blue-400 bg-blue-600/10",
    teal: "border-teal-500/20 shadow-teal-600/5 text-teal-400 bg-teal-600/10",
    purple:
      "border-purple-500/20 shadow-purple-600/5 text-purple-400 bg-purple-600/10",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`bg-[#161b26] border rounded-2xl p-6 shadow-xl flex items-center justify-between relative overflow-hidden group hover:border-white/10 transition-colors ${colorMap[trendColor] || colorMap.blue}`}
    >
      {/* Background Subtle Glow */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/2 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

      {/* Left Text Content */}
      <div className="space-y-2 relative z-10">
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
          {title}
        </p>
        <h3 className="text-3xl font-black text-white tracking-tight">
          {value}
        </h3>
        {description && (
          <p className="text-xs text-gray-500 font-medium">{description}</p>
        )}
      </div>

      {/* Right Icon Box */}
      <div
        className={`p-4 rounded-xl shrink-0 ${colorMap[trendColor].split(" ").pop()}`}
      >
        {icon}
      </div>
    </motion.div>
  );
}
