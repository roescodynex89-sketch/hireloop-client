// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { authClient } from "@/lib/auth-client";
// import { HiShieldCheck, HiUsers, HiBriefcase, HiOfficeBuilding } from "react-icons/hi";

// export default function AdminDashboard() {
//   const router = useRouter();
//   const { data: session, isPending } = authClient.useSession();
  
//   const [loading, setLoading] = useState(true);
//   const [adminData, setAdminData] = useState(null);

//   useEffect(() => {
//     // ইউজার লগইন না থাকলে সরাসরি লগইন পেজে রিডাইরেক্ট
//     if (!isPending && !session) {
//       router.push("/login");
//       return;
//     }

//     if (session?.user?.id) {
//       const safetyTimeout = setTimeout(() => {
//         setLoading(false);
//       }, 3000);

//       // ব্যাকএন্ড থেকে অ্যাডমিনের লাইভ ডাটা ও রোল ভ্যালিডেশন নিয়ে আসা
//       fetch(`http://localhost:5000/api/users/${session.user.id}`)
//         .then((res) => res.json())
//         .then((data) => {
//           setAdminData(data);
          
//           // 🎯 ক্রিশিয়াল সিকিউরিটি লক: রোল যদি 'admin' না হয়, তবেই তাকে হোমপেজে তাড়িয়ে দেবে
//           const currentRole = data?.role || session?.user?.role || "";
//           if (currentRole.toLowerCase() !== "admin") {
//             router.push("/");
//           }
//         })
//         .catch((err) => {
//           console.error("Admin verification failed:", err);
//           router.push("/"); // এরর খেলেও সেফটির জন্য হোমপেজে ব্যাক করাবে
//         })
//         .finally(() => {
//           clearTimeout(safetyTimeout);
//           setLoading(false);
//         });
//     }
//   }, [session, isPending, router]);

//   if (isPending || loading) {
//     return (
//       <div className="flex flex-col items-center justify-center py-40 space-y-4 text-white">
//         <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
//         <p className="text-gray-400 text-sm animate-pulse">Verifying Admin Credentials...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-8 text-white mt-20">
//       {/* Admin Header */}
//       <div className="bg-gradient-to-r from-red-950/40 to-[#161b26] border border-red-500/20 p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
//         <div>
//           <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
//             <HiShieldCheck className="text-red-500 text-4xl" />
//             Admin Control Center
//           </h1>
//           <p className="text-gray-400 text-sm mt-1">
//             Welcome back, {session?.user?.name}. Manage platform job approvals and companies.
//           </p>
//         </div>
//         <div className="bg-red-500/10 text-red-400 px-4 py-1.5 rounded-full font-bold text-xs uppercase border border-red-500/30 tracking-wider">
//           Root Authorized
//         </div>
//       </div>

//       {/* Admin Quick Menu Navigation Links */}
//       <div className="grid sm:grid-cols-2 gap-6">
//         {/* Manage Jobs Card */}
//         <div 
//           onClick={() => router.push("/admin/jobs")}
//           className="bg-[#161b26] border border-white/5 hover:border-red-500/30 p-6 rounded-2xl flex items-center gap-5 shadow-lg cursor-pointer transition-all hover:scale-[1.02] group"
//         >
//           <div className="p-4 bg-red-500/10 rounded-xl text-red-400 text-3xl group-hover:bg-red-500/20">
//             <HiBriefcase />
//           </div>
//           <div>
//             <div className="text-xl font-bold group-hover:text-red-400 transition-colors">Manage Jobs</div>
//             <p className="text-gray-400 text-xs mt-0.5">Approve or reject job postings from recruiters.</p>
//           </div>
//         </div>

//         {/* Manage Companies Card */}
//         <div 
//           onClick={() => router.push("/admin/companies")}
//           className="bg-[#161b26] border border-white/5 hover:border-red-500/30 p-6 rounded-2xl flex items-center gap-5 shadow-lg cursor-pointer transition-all hover:scale-[1.02] group"
//         >
//           <div className="p-4 bg-red-500/10 rounded-xl text-red-400 text-3xl group-hover:bg-red-500/20">
//             <HiOfficeBuilding />
//           </div>
//           <div>
//             <div className="text-xl font-bold group-hover:text-red-400 transition-colors">Company Verification</div>
//             <p className="text-gray-400 text-xs mt-0.5">Track and update company profile status.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { HiShieldCheck, HiBriefcase, HiOfficeBuilding } from "react-icons/hi";

export default function AdminDashboard() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  
  const [loading, setLoading] = useState(true);
  const [adminData, setAdminData] = useState(null);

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
          setAdminData(data);
          const currentRole = data?.role || session?.user?.role || "";
          if (currentRole.toLowerCase() !== "admin") {
            router.push("/");
          }
        })
        .catch((err) => {
          console.error("Admin verification failed:", err);
          router.push("/");
        })
        .finally(() => {
          clearTimeout(safetyTimeout);
          setLoading(false);
        });
    }
  }, [session, isPending, router]);

  if (isPending || loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-4 text-white">
        <div className="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm animate-pulse">Verifying Admin Credentials...</p>
      </div>
    );
  }

  return (
    // 🔥 ন্যাভবারের নিচে ঢাকা পড়া আটকাতে pt-32 এবং সেন্টারিং এর জন্য w-[92%] max-w-7xl ব্যবহার করা হয়েছে
    <div className="pt-32 pb-16 min-h-screen text-white w-[92%] max-w-7xl mx-auto space-y-10">
      
      {/* Premium Admin Header */}
      <div className="relative overflow-hidden backdrop-blur-md bg-gradient-to-r from-red-950/30 to-black/40 border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 group">
        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent opacity-30 pointer-events-none" />
        <div className="z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight flex items-center gap-3">
            <HiShieldCheck className="text-red-500 text-4xl animate-pulse" />
            Admin Control Center
          </h1>
          <p className="text-gray-400 text-sm md:text-base mt-2 max-w-xl">
            Welcome back, <span className="text-white font-semibold">{session?.user?.name}</span>. Securely manage platform job approvals and system corporate entities.
          </p>
        </div>
        <div className="z-10 self-start md:self-center bg-red-500/10 text-red-400 px-5 py-2 rounded-xl font-bold text-xs uppercase border border-red-500/20 tracking-widest shadow-inner">
          Root Authorized
        </div>
      </div>

      {/* Admin Operations Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Manage Jobs Card */}
        <div 
          onClick={() => router.push("/admin/jobs")}
          className="relative bg-gradient-to-b from-[#161b26]/60 to-black/40 border border-white/10 hover:border-red-500/40 p-8 rounded-2xl flex items-start gap-6 shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 group"
        >
          <div className="p-4 bg-red-500/10 rounded-2xl text-red-400 text-4xl border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 shadow-lg">
            <HiBriefcase />
          </div>
          <div className="space-y-1.5">
            <div className="text-xl font-bold group-hover:text-red-400 transition-colors duration-200">
              Manage Job Postings
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Review real-time job recruitment requests. Approve for live status or reject violation attempts.
            </p>
          </div>
        </div>

        {/* Manage Companies Card */}
        <div 
          onClick={() => router.push("/admin/companies")}
          className="relative bg-gradient-to-b from-[#161b26]/60 to-black/40 border border-white/10 hover:border-red-500/40 p-8 rounded-2xl flex items-start gap-6 shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 group"
        >
          <div className="p-4 bg-red-500/10 rounded-2xl text-red-400 text-4xl border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 shadow-lg">
            <HiOfficeBuilding />
          </div>
          <div className="space-y-1.5">
            <div className="text-xl font-bold group-hover:text-red-400 transition-colors duration-200">
              Company Verification
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Track legal enterprise identities, audit setup configurations, and update onboarding validation status.
            </p>
          </div>
        </div>
{/* Manage Users Card (Module 61-9) */}
<div 
  onClick={() => router.push("/admin/users")}
  className="relative bg-gradient-to-b from-[#161b26]/60 to-black/40 border border-white/10 hover:border-red-500/40 p-8 rounded-2xl flex items-start gap-6 shadow-xl cursor-pointer transition-all duration-300 hover:-translate-y-1 group"
>
  <div className="p-4 bg-red-500/10 rounded-2xl text-red-400 text-4xl border border-red-500/20 group-hover:bg-red-500 group-hover:text-white transition-all duration-300 shadow-lg">
    <HiShieldCheck />
  </div>
  <div className="space-y-1.5">
    <div className="text-xl font-bold group-hover:text-red-400 transition-colors duration-200">
      User Rank & Role Permissions
    </div>
    <p className="text-gray-400 text-sm leading-relaxed">
      Dynamically upgrade or downgrade global profiles. Assign Seeker, Recruiter, or Admin capabilities.
    </p>
  </div>
</div>
      </div>
    </div>
  );
}