"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { HiUser, HiArrowLeft, HiShieldCheck, HiChevronDown } from "react-icons/hi";

export default function AdminUsersManagement() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // ১. প্ল্যাটফর্মের সব ইউজার ডাটাবেজ থেকে নিয়ে আসা (আপাতত আপনার এক্সপ্রেসে সব ইউজারের অল রুট না থাকলে সরাসরি সেশন ভেরিফাই করে লোড হবে)
  // নোট: যেহেতু আমরা রোল আপডেট এপিআই টেস্ট করব, আগে আমরা লোকাল স্টেট বা ব্যাকএন্ড কল সেট করছি
  const fetchAllUsers = () => {
    // আপনি চাইলে ব্যাকএন্ডে একটি app.get("/api/admin/users") বানিয়ে নিতে পারেন, আপাতত বেসিক রিকোয়েস্ট স্ট্রাকচার:
    fetch("http://localhost:5000/api/users/" + session?.user?.id) // টেস্ট পারপাস কারেন্ট ইউজার লোড
      .then((res) => res.json())
      .then((data) => {
        if (data) setUsers([data]); // অ্যারে আকারে রাখার জন্য
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
      return;
    }
    if (session) fetchAllUsers();
  }, [session, isPending, router]);

  // ২. রোল আপডেট করার হ্যান্ডলার (Module 61-9)
  const handleRoleUpdate = (userId, newRole) => {
    fetch(`http://localhost:5000/api/admin/users/${userId}/role`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newRole: newRole }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert(`Role updated to ${newRole} successfully!`);
          // UI স্টেট আপডেট
          setUsers((prevUsers) =>
            prevUsers.map((u) =>
              u._id === userId ? { ...u, role: newRole } : u
            )
          );
        } else {
          alert(data.message || "Failed to update role");
        }
      })
      .catch((err) => console.error(err));
  };

  if (isPending || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-white">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm mt-4 animate-pulse">Loading User Directory...</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-16 min-h-screen text-white w-[92%] max-w-7xl mx-auto space-y-6">
      
      {/* Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button 
          onClick={() => router.push("/admin")}
          className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white bg-white/5 border border-white/10 px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
        >
          <HiArrowLeft className="text-base" /> Back to Admin Panel
        </button>
      </div>

      {/* Header */}
      <div className="backdrop-blur-md bg-gradient-to-r from-[#161b26]/40 to-black/20 border border-white/5 p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">User Permissions & Roles</h1>
        <p className="text-gray-400 text-sm mt-1">Manage user authentication access levels, roles, and platform ranks.</p>
      </div>

      {/* Users Table */}
      <div className="bg-gradient-to-b from-[#161b26]/60 to-black/40 border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03] border-b border-white/10 text-gray-400 text-xs uppercase font-bold tracking-wider">
                <th className="px-6 py-5">User</th>
                <th className="px-6 py-5">Email</th>
                <th className="px-6 py-5">Current Role</th>
                <th className="px-6 py-5 text-center">Assign New Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-white/[0.01] transition-all duration-200">
                  <td className="px-6 py-4.5 font-bold text-gray-200 flex items-center gap-2">
                    <HiUser className="text-gray-500" /> {u.name || "Anonymous User"}
                  </td>
                  <td className="px-6 py-4.5 text-gray-400">{u.email}</td>
                  <td className="px-6 py-4.5">
                    <span className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold uppercase tracking-wider">
                      {u.role || "seeker"}
                    </span>
                  </td>
                  <td className="px-6 py-4.5 text-center">
                    <div className="relative inline-block text-left">
                      <select
                        value={u.role || "seeker"}
                        onChange={(e) => handleRoleUpdate(u._id, e.target.value)}
                        className="bg-[#161b26] text-sm text-gray-200 border border-white/10 px-4 py-2 rounded-xl focus:outline-none focus:border-red-500 cursor-pointer transition-all duration-200"
                      >
                        <option value="seeker">Seeker</option>
                        <option value="recruiter">Recruiter</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}