"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  HiBriefcase,
  HiCurrencyDollar,
  HiLocationMarker,
  HiDocumentText,
  HiClipboardList,
} from "react-icons/hi";
import { createJobAction } from "../../../../lib/actions/jobs";
import { authClient } from "@/lib/auth-client";

export default function PostJobPage() {
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(""); // 🎯 এরর দেখানোর জন্য স্টেট নিলাম
  const { data: session } = authClient.useSession();
  const [company, setCompany] = useState(null);

  useEffect(() => {
    if (session?.user?.id) {
      fetch(`http://localhost:5000/api/company/recruiter/${session.user.id}`)
        .then((res) => res.json())
        .then((data) => setCompany(data));
    }
  }, [session]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: { jobType: "Full-time" } });

  const onSubmit = async (data) => {
    if (!company) {
      alert("Please create your company profile first!");
      return;
    }

    setLoading(true);

    const finalData = {
      ...data,
      recruiterId: session.user.id,
      companyName: company.name,
      companyLogo: company.logoUrl,
      createdAt: new Date(),
    };

    const result = await createJobAction(finalData);

    if (result.success) {
      alert("🎉 Job posted successfully!");
      reset();
    } else {
      setSubmitError(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 text-white">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          Post a New Job
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Fill out the details below to publish your job opening.
        </p>
      </div>

      {submitError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl text-center font-medium">
          {submitError}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#161b26] border border-white/5 rounded-3xl p-6 md:p-8 shadow-2xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Job Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Job Title
            </label>
            <div className="relative flex items-center">
              <HiBriefcase className="absolute left-4 text-gray-500 text-lg" />
              <input
                type="text"
                placeholder="e.g. Senior React Developer"
                {...register("title", { required: "Job title is required" })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-all"
              />
            </div>
            {errors.title && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.title.message}
              </span>
            )}
          </div>

          {/* Job Type & Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Job Type
              </label>
              <div className="relative flex items-center">
                <HiClipboardList className="absolute left-4 text-gray-500 text-lg" />
                <select
                  {...register("jobType", { required: "Job type is required" })}
                  className="w-full bg-[#1e2533] border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/60 transition-all appearance-none cursor-pointer"
                >
                  <option value="Full-time" className="bg-[#161b26]">
                    Full-time
                  </option>
                  <option value="Part-time" className="bg-[#161b26]">
                    Part-time
                  </option>
                  <option value="Remote" className="bg-[#161b26]">
                    Remote
                  </option>
                  <option value="Contract" className="bg-[#161b26]">
                    Contract
                  </option>
                </select>
                <div className="pointer-events-none absolute right-4 text-gray-500 text-xs">
                  ▼
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Location
              </label>
              <div className="relative flex items-center">
                <HiLocationMarker className="absolute left-4 text-gray-500 text-lg" />
                <input
                  type="text"
                  placeholder="e.g. Dhaka, Bangladesh"
                  {...register("location", {
                    required: "Location is required",
                  })}
                  className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-all"
                />
              </div>
              {errors.location && (
                <span className="text-xs text-red-400 mt-1.5 block font-medium">
                  {errors.location.message}
                </span>
              )}
            </div>
          </div>

          {/* Salary Range */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Salary Range
            </label>
            <div className="relative flex items-center">
              <HiCurrencyDollar className="absolute left-4 text-gray-500 text-lg" />
              <input
                type="text"
                placeholder="e.g. $60,000 - $80,000"
                {...register("salary", {
                  required: "Salary details are required",
                })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-all"
              />
            </div>
            {errors.salary && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.salary.message}
              </span>
            )}
          </div>

          {/* Job Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Job Description
            </label>
            <div className="relative flex items-start">
              <HiDocumentText className="absolute left-4 top-3.5 text-gray-500 text-lg" />
              <textarea
                rows={4}
                placeholder="Describe the responsibilities..."
                {...register("description", {
                  required: "Job description is required",
                })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-all resize-none"
              />
            </div>
            {errors.description && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.description.message}
              </span>
            )}
          </div>

          {/* Job Requirements */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Requirements
            </label>
            <div className="relative flex items-start">
              <HiClipboardList className="absolute left-4 top-3.5 text-gray-500 text-lg" />
              <textarea
                rows={3}
                placeholder="e.g. 3+ years React experience..."
                {...register("requirements", {
                  required: "Requirements are required",
                })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 transition-all resize-none"
              />
            </div>
            {errors.requirements && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.requirements.message}
              </span>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-all active:scale-95 disabled:opacity-50 shadow-lg shadow-blue-600/20"
            >
              {loading ? "Publishing..." : "Publish Job"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
