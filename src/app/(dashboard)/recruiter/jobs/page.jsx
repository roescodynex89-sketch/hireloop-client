"use client";

import { useState, useEffect } from "react";
import { HiTrash, HiPencilAlt, HiX } from "react-icons/hi";
import { authClient } from "@/lib/auth-client";

export default function JobsList() {
  const { data: session } = authClient.useSession();
  const [jobs, setJobs] = useState([]);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [updateLoading, setUpdateLoading] = useState(false);

  useEffect(() => {
    if (session?.user?.id) {
      fetch(`http://localhost:5000/api/jobs/recruiter/${session.user.id}`)
        .then((res) => res.json())
        .then((data) => setJobs(data));
    }
  }, [session]);

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this job?")) {
      try {
        const res = await fetch(`http://localhost:5000/api/jobs/${id}`, {
          method: "DELETE",
        });
        const result = await res.json();
        if (result.success) {
          setJobs(jobs.filter((j) => j._id !== id));
          alert("Job deleted successfully!");
        }
      } catch (error) {
        alert("Failed to delete job.");
      }
    }
  };

  const openEditModal = (job) => {
    setEditingJob({ ...job });
    setIsEditModalOpen(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingJob((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);

    try {
      const res = await fetch(
        `http://localhost:5000/api/jobs/${editingJob._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: editingJob.title,
            location: editingJob.location,
            jobType: editingJob.jobType,
            salary: editingJob.salary,
            description: editingJob.description,
            requirements: editingJob.requirements,
          }),
        },
      );

      const result = await res.json();

      if (result.success) {
        setJobs(jobs.map((j) => (j._id === editingJob._id ? editingJob : j)));
        alert("🎉 Job updated successfully!");
        setIsEditModalOpen(false);
      } else {
        alert("❌ Failed to update job.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    } finally {
      setUpdateLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold text-white mb-2">
        My Posted Jobs ({jobs.length})
      </h2>

      <div className="grid grid-cols-1 gap-4">
        {jobs.length === 0 ? (
          <p className="text-gray-500 text-sm">No jobs posted yet.</p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="bg-[#161b26] p-5 rounded-2xl border border-white/5 flex justify-between items-center shadow-lg"
            >
              <div>
                <h3 className="text-white font-bold text-lg">{job.title}</h3>
                <p className="text-gray-400 text-sm mt-1">
                  {job.location} •{" "}
                  <span className="text-blue-400">{job.jobType}</span>
                </p>
                {job.salary && (
                  <p className="text-gray-500 text-xs mt-1">
                    Salary: {job.salary}
                  </p>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => openEditModal(job)}
                  className="p-2 text-blue-400 hover:bg-blue-500/10 rounded-xl transition-all"
                  title="Edit Job"
                >
                  <HiPencilAlt size={22} />
                </button>
                <button
                  onClick={() => handleDelete(job._id)}
                  className="p-2 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                  title="Delete Job"
                >
                  <HiTrash size={22} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* 🛠️ Edit Job Modal Component */}
      {isEditModalOpen && editingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#161b26] border border-white/10 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg"
            >
              <HiX size={20} />
            </button>

            <h3 className="text-xl font-bold text-white mb-4">
              Edit Job Details
            </h3>

            <form
              onSubmit={handleUpdateSubmit}
              className="space-y-4 text-sm text-white"
            >
              {/* Job Title */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Job Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={editingJob.title || ""}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>

              {/* Job Type & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Job Type
                  </label>
                  <select
                    name="jobType"
                    value={editingJob.jobType || "Full-time"}
                    onChange={handleInputChange}
                    className="w-full bg-[#1e2533] border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Remote">Remote</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={editingJob.location || ""}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              {/* Salary */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Salary Range
                </label>
                <input
                  type="text"
                  name="salary"
                  value={editingJob.salary || ""}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 transition-all"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={editingJob.description || ""}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 transition-all resize-none"
                />
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                  Requirements
                </label>
                <textarea
                  name="requirements"
                  rows={2}
                  value={editingJob.requirements || ""}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white focus:outline-none focus:border-blue-500 transition-all resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={updateLoading}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all disabled:opacity-50"
                >
                  {updateLoading ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
