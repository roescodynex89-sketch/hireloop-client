"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { HiSearch, HiLocationMarker, HiBriefcase } from "react-icons/hi";
import Image from "next/image";

// Common & Reusable Pagination Function Component
function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-2 mt-8 pb-4">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 bg-white/5 border border-white/10 text-xs font-medium rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition active:scale-95 text-white"
      >
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`w-9 h-9 text-xs font-bold rounded-xl transition ${
            currentPage === page
              ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
              : "bg-white/5 border border-white/10 text-gray-400 hover:bg-white/10"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 bg-white/5 border border-white/10 text-xs font-medium rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition active:scale-95 text-white"
      >
        Next
      </button>
    </div>
  );
}

// URL Search Params
function BrowseJobsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL Query Parameters State)
  const titleParam = searchParams.get("title") || "";
  const locationParam = searchParams.get("location") || "";
  const jobTypeParam = searchParams.get("jobType") || "";
  const pageParam = parseInt(searchParams.get("page")) || 1;

  const [searchTerm, setSearchTerm] = useState(titleParam);
  const [locationFilter, setLocationFilter] = useState(locationParam);

  const [jobs, setJobs] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const updateURL = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    if (key !== "page") {
      params.set("page", "1");
    }

    router.push(`/jobs?${params.toString()}`);
  };

  useEffect(() => {
    setLoading(true);

    const query = new URLSearchParams({
      page: pageParam,
      limit: 6,
      ...(titleParam && { title: titleParam }),
      ...(locationParam && { location: locationParam }),
      ...(jobTypeParam && { jobType: jobTypeParam }),
    });

    fetch(`http://localhost:5000/api/jobs?${query.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setJobs(data.jobs);
          setTotalPages(data.totalPages);
        }
      })
      .catch((err) => console.error("Error fetching jobs:", err))
      .finally(() => setLoading(false));
  }, [titleParam, locationParam, jobTypeParam, pageParam]);

  return (
    <div className="mt-18 max-w-5xl mx-auto p-4 md:p-6 text-white space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Explore Opportunities</h1>
        <p className="text-gray-400 text-sm">
          Find your next dream job from the best companies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#161b26] p-4 rounded-2xl border border-white/10在本">
        {/* Title Search */}
        <div className="relative flex items-center">
          <HiSearch className="absolute left-4 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search by job title..."
            className="w-full pl-11 pr-4 py-2.5 bg-white/5 rounded-xl border border-white/5 focus:outline-none focus:border-blue-500 text-sm text-gray-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && updateURL("title", searchTerm)
            }
          />
        </div>

        {/* Location Search */}
        <div className="relative flex items-center">
          <HiLocationMarker
            className="absolute left-4 text-gray-400"
            size={18}
          />
          <input
            type="text"
            placeholder="Filter by location (e.g. Dhaka)..."
            className="w-full pl-11 pr-4 py-2.5 bg-white/5 rounded-xl border border-white/5 focus:outline-none focus:border-blue-500 text-sm text-gray-200"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && updateURL("location", locationFilter)
            }
          />
        </div>

        {/* Job Type Filter */}
        <div className="relative flex items-center">
          <HiBriefcase className="absolute left-4 text-gray-400" size={18} />
          <select
            className="w-full pl-11 pr-4 py-2.5 bg-[#1e2533] rounded-xl border border-white/5 focus:outline-none focus:border-blue-500 text-sm appearance-none text-gray-300 cursor-pointer"
            value={jobTypeParam}
            onChange={(e) => updateURL("jobType", e.target.value)}
          >
            <option value="">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      {/* 💼 জব কার্ড রেন্ডারিং এবং লোডার এরিয়া */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : jobs.length > 0 ? (
        <div className="grid gap-4">
          {jobs.map((job) => (
            <Link href={`/jobs/${job._id}`} key={job._id}>
              <div className="bg-[#161b26] p-5 rounded-2xl border border-white/5 hover:border-blue-500/50 transition-all duration-200 flex items-center gap-4 group">
                {job.companyLogo && (
                  <Image
                    src={job.companyLogo}
                    alt="Company Logo"
                    width={80}
                    height={80}
                    className="rounded-xl object-cover bg-white/5 p-1.5 border border-white/10"
                  />
                )}

                <div className="flex-1 space-y-1">
                  <h2 className="text-lg font-bold group-hover:text-blue-400 transition-colors">
                    {job.title}
                  </h2>
                  <p className="text-gray-400 text-sm font-medium">
                    {job.companyName || "Unknown Company"}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 pt-1">
                    <span className="bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                      {job.jobType || "Not Specified"}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiLocationMarker /> {job.location || "Remote"}
                    </span>
                    {job.salary && (
                      <span className="text-green-400 font-semibold">
                        {job.salary}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-[#161b26] border border-dashed border-white/10 rounded-2xl text-gray-400">
          No jobs found matching your criteria.
        </div>
      )}

      <Pagination
        currentPage={pageParam}
        totalPages={totalPages}
        onPageChange={(targetPage) => updateURL("page", targetPage)}
      />
    </div>
  );
}

export default function BrowseJobs() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center min-h-[50vh]">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }
    >
      <BrowseJobsContent />
    </Suspense>
  );
}
