"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  HiBriefcase,
  HiCreditCard,
  HiCheckCircle,
  HiExclamationCircle,
} from "react-icons/hi";

export default function SeekerDashboard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [userPlan, setUserPlan] = useState("free");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
      return;
    }

    if (session?.user?.id) {
     
      const safetyTimeout = setTimeout(() => {
        setLoading(false);
      }, 3000);

     
      fetch(`http://localhost:5000/api/users/${session.user.id}`)
        .then((res) => res.json())
        .then((data) => {
          setUserPlan(data?.plan || "free");

          
          const currentRole = data?.role || session?.user?.role || "";
          if (currentRole !== "seeker" && currentRole !== "job_seeker") {
            router.push("/");
          }
        })
        .catch(() => {
          setUserPlan("free");
        });

      
      fetch(`http://localhost:5000/api/applications/seeker/${session.user.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setApplications(data);
          }
        })
        .catch((err) => console.error("Error fetching applications:", err));

      Promise.all([
        fetch(`http://localhost:5000/api/users/${session.user.id}`),
        fetch(
          `http://localhost:5000/api/applications/seeker/${session.user.id}`,
        ),
      ]).finally(() => {
        clearTimeout(safetyTimeout);
        setLoading(false);
      });
    }
  }, [session, isPending, router]);

  if (isPending || loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 space-y-4 text-white">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm animate-pulse">
          Loading profile dashboards...
        </p>
      </div>
    );
  }

  const appliedCount = applications.length;
  const isFree = userPlan === "free";

  return (
    <div className="space-y-8 text-white">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-slate-900 to-[#161b26] border border-white/10 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Welcome, {session?.user?.name}
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Manage your professional profile, subscription and tracking status.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Account Type:</span>
          <span
            className={`px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-md ${
              isFree
                ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                : "bg-blue-500/10 text-blue-400 border border-blue-500/30 shadow-blue-500/10"
            }`}
          >
            <HiCreditCard />
            {userPlan} Account
          </span>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-[#161b26] border border-white/5 p-6 rounded-2xl flex items-center gap-5 shadow-lg">
          <div className="p-4 bg-blue-600/10 rounded-xl text-blue-400 text-3xl">
            <HiBriefcase />
          </div>
          <div>
            <div className="text-2xl font-extrabold">{appliedCount}</div>
            <p className="text-gray-400 text-xs mt-0.5">Jobs Applied So Far</p>
          </div>
        </div>

        <div className="bg-[#161b26] border border-white/5 p-6 rounded-2xl flex items-center gap-5 shadow-lg relative overflow-hidden">
          <div
            className={`p-4 rounded-xl text-3xl ${isFree ? "bg-amber-500/10 text-amber-400" : "bg-emerald-500/10 text-emerald-400"}`}
          >
            {isFree ? <HiExclamationCircle /> : <HiCheckCircle />}
          </div>
          <div className="flex-1">
            <div className="text-xl font-extrabold">
              {isFree ? `${appliedCount} / 3 Used` : "Unlimited Access"}
            </div>
            <p className="text-gray-400 text-xs mt-0.5">
              {isFree
                ? "Free tier allows up to 3 applications"
                : "Pro Plan Activated — Apply as much as you want!"}
            </p>
            {isFree && (
              <div className="w-full bg-white/5 h-1.5 rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${appliedCount >= 3 ? "bg-red-500" : "bg-amber-500"}`}
                  style={{
                    width: `${Math.min((appliedCount / 3) * 100, 100)}%`,
                  }}
                />
              </div>
            )}
          </div>
          {isFree && appliedCount >= 3 && (
            <button
              onClick={() => router.push("/pricing")}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all active:scale-95 shadow-md"
            >
              Upgrade
            </button>
          )}
        </div>
      </div>

      {/* Tracking Table */}
      <div className="bg-[#161b26] border border-white/10 rounded-2xl shadow-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-lg font-bold">Applications Tracking List</h2>
          <span className="bg-white/5 text-gray-300 text-xs px-2.5 py-1 rounded-md font-medium">
            {appliedCount} Total
          </span>
        </div>

        {appliedCount === 0 ? (
          <div className="text-center py-16 text-gray-500 space-y-2">
            <HiBriefcase className="text-5xl mx-auto text-gray-600" />
            <p className="text-sm">You haven't applied for any jobs yet.</p>
            <button
              onClick={() => router.push("/jobs")}
              className="text-blue-400 hover:underline text-xs font-medium"
            >
              Browse and apply for jobs
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.02] border-b border-white/5 text-gray-400 text-xs uppercase font-semibold tracking-wider">
                  <th className="px-6 py-4">Job Title</th>
                  <th className="px-6 py-4">Company Name</th>
                  <th className="px-6 py-4">Applied Date</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {applications.map((app) => (
                  <tr
                    key={app._id}
                    className="hover:bg-white/[0.01] transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-200">
                      {app.jobTitle}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {app.companyName}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {app.appliedAt
                        ? new Date(app.appliedAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-medium border border-blue-500/20">
                        Submitted
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
