"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { HiCheck, HiX, HiOfficeBuilding, HiArrowLeft, HiGlobeAlt, HiLocationMarker } from "react-icons/hi";

export default function AdminCompaniesManagement() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  // ১. সব কোম্পানির ডাটা লোড করার ফাংশন
  const fetchAllCompanies = () => {
    fetch("http://localhost:5000/api/admin/companies",{
      method:"GET",
      credentials:'include',
      headers:{
        "Content-Type":"application/json"
      }
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCompanies(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
      return;
    }
    fetchAllCompanies();
  }, [session, isPending, router]);

  // ২. কোম্পানির স্ট্যাটাস (Approve / Reject) আপডেট করার হ্যান্ডলার
  const handleStatusUpdate = (companyId, newStatus) => {
    fetch(`http://localhost:5000/api/admin/companies/${companyId}/status`, {
      method: "PATCH",
        credentials:'include',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          // রিয়েল-টাইমে UI আপডেট করার জন্য স্টেট চেঞ্জ করা হচ্ছে
          setCompanies((prevCompanies) =>
            prevCompanies.map((company) =>
              company._id === companyId ? { ...company, status: newStatus } : company
            )
          );
        }
      })
      .catch((err) => console.error(err));
  };

  if (isPending || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-white">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm mt-4 animate-pulse">Loading Company Profiles...</p>
      </div>
    );
  }

  return (
    // 🔥 ন্যাভবারের সাথে ১:১ অ্যালাইনমেন্ট বজায় রাখার জন্য pt-32 এবং w-[92%] max-w-7xl ব্যবহার করা হয়েছে
    <div className="pt-32 pb-16 min-h-screen text-white w-[92%] max-w-7xl mx-auto space-y-6">
      
      {/* Top Actionable Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button 
          onClick={() => router.push("/admin")}
          className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white bg-white/5 border border-white/10 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95 self-start"
        >
          <HiArrowLeft className="text-base" /> Back to Admin Panel
        </button>
        
        <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-xs px-4 py-2 rounded-xl font-bold uppercase tracking-wider self-start sm:self-auto shadow-inner">
          {companies.length} Total Enterprise Profiles
        </span>
      </div>

      {/* Premium Section Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-[#161b26]/40 to-black/20 border border-white/5 p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Company Verification</h1>
        <p className="text-gray-400 text-sm mt-1">
          Audit business authenticity, track official domains, and grant corporate verification clearance.
        </p>
      </div>

      {/* Main Glassmorphism Table Container */}
      <div className="bg-gradient-to-b from-[#161b26]/60 to-black/40 border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
        {companies.length === 0 ? (
          <div className="text-center py-20 text-gray-500 space-y-3">
            <HiOfficeBuilding className="text-6xl mx-auto text-gray-600 animate-pulse" />
            <p className="text-base font-medium">No registered companies found on the platform.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/[0.03] border-b border-white/10 text-gray-400 text-xs uppercase font-bold tracking-wider">
                  <th className="px-6 py-5">Company Name</th>
                  <th className="px-6 py-5">Location</th>
                  <th className="px-6 py-5">Website / Domain</th>
                  <th className="px-6 py-5">Verification</th>
                  <th className="px-6 py-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm">
                {companies.map((company) => (
                  <tr key={company._id} className="hover:bg-white/[0.01] transition-all duration-200">
                    {/* Company info with basic dynamic spacing */}
                    <td className="px-6 py-4.5 font-bold text-gray-200 text-base">{company.name}</td>
                    <td className="px-6 py-4.5 text-gray-300 font-medium">
                      <div className="flex items-center gap-1.5">
                        <HiLocationMarker className="text-gray-500 text-sm" />
                        {company.location || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4.5 text-blue-400 font-medium">
                      {company.website ? (
                        <a 
                          href={company.website.startsWith("http") ? company.website : `https://${company.website}`}
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-1.5 hover:underline text-xs tracking-wide"
                        >
                          <HiGlobeAlt className="text-sm" /> {company.website}
                        </a>
                      ) : (
                        <span className="text-gray-500 text-xs">No Website Shared</span>
                      )}
                    </td>
                    <td className="px-6 py-4.5">
                      <span className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-widest border ${
                        company.status === "approved" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                        company.status === "rejected" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                        "bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse"
                      }`}>
                        {company.status || "pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4.5">
                      <div className="flex items-center justify-center gap-3">
                        {/* Approve Button */}
                        <button
                          disabled={company.status === "approved"}
                          onClick={() => handleStatusUpdate(company._id, "approved")}
                          className={`p-2.5 rounded-xl text-base transition-all duration-200 shadow-md ${
                            company.status === "approved" 
                              ? "bg-white/5 text-white/20 cursor-not-allowed border border-white/5" 
                              : "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-500/30 active:scale-90"
                          }`}
                          title="Approve Company"
                        >
                          <HiCheck />
                        </button>

                        {/* Reject Button */}
                        <button
                          disabled={company.status === "rejected"}
                          onClick={() => handleStatusUpdate(company._id, "rejected")}
                          className={`p-2.5 rounded-xl text-base transition-all duration-200 shadow-md ${
                            company.status === "rejected" 
                              ? "bg-white/5 text-white/20 cursor-not-allowed border border-white/5" 
                              : "bg-red-600 hover:bg-red-500 text-white border border-red-500/30 active:scale-90"
                          }`}
                          title="Reject Company"
                        >
                          <HiX />
                        </button>
                      </div>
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