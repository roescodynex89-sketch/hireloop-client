"use client";

import { HiBriefcase, HiUsers, HiCheckCircle } from "react-icons/hi";
import StatsCard from "@/components/dashboard/StatsCard";

export default function RecruiterDashboard() {
  const statsData = [
    {
      title: "Total Jobs Posted",
      value: "12",
      icon: <HiBriefcase className="text-2xl" />,
      description: "Jobs submitted by you",
      trendColor: "blue",
    },
    {
      title: "Total Applications",
      value: "148",
      icon: <HiUsers className="text-2xl" />,
      description: "Candidates applied so far",
      trendColor: "purple",
    },
    {
      title: "Active Listings",
      value: "8",
      icon: <HiCheckCircle className="text-2xl" />,
      description: "Currently live and accepting responses",
      trendColor: "teal",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Recruiter Overview
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Here is whats happening with your job postings today.
        </p>
      </div>

      {/* Grid Layout for Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            description={stat.description}
            trendColor={stat.trendColor}
          />
        ))}
      </div>

      {/* Recent Activity / Graph placeholder for future scalability */}
      <div className="bg-[#161b26] border border-white/5 rounded-2xl p-6 mt-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
          Recent Activity Log
        </h3>
        <div className="text-center py-8 text-gray-500 text-sm border border-dashed border-white/5 rounded-xl">
          No new notifications or candidate actions recorded today.
        </div>
      </div>
    </div>
  );
}
