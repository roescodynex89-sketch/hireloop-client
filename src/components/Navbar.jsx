
// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { useRouter } from "next/navigation";

// import { HiMenuAlt3, HiX, HiChartBar, HiUserCircle } from "react-icons/hi";
// import logo from "../assets/logo.png";
// import ThemeToggle from "./ThemeToggle";

// import { authClient } from "@/lib/auth-client";

// const Navbar = () => {
//   const router = useRouter();
//   const [isOpen, setIsOpen] = useState(false);

//   const { data: session, isPending } = authClient.useSession();

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   const handleLogout = async () => {
//     await authClient.signOut({
//       fetchOptions: {
//         onSuccess: () => {
//           router.push("/login");
//         },
//       },
//     });
//     setIsOpen(false);
//   };

//   const navLinks = [
//     { name: "Browse Jobs", path: "/jobs" },
//     { name: "Company", path: "/company" },
//     { name: "Pricing", path: "/pricing" },
//   ];

//   return (
//     <nav className="dark fixed top-4 inset-x-0 mx-auto w-[92%] max-w-7xl z-50 text-white">
//       <div className="backdrop-blur-md bg-black/40 border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl transition-all duration-300">
//         {/* Logo Section */}
//         <Link href="/" className="flex items-center gap-2">
//           <Image
//             src={logo}
//             alt="HireLoop Logo"
//             width={120}
//             height={35}
//             priority
//             className="object-contain"
//           />
//         </Link>

//         {/* Desktop Navigation Links */}
//         <div className="hidden md:flex items-center gap-8">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.path}
//               className="text-sm font-medium tracking-wide text-white/70 hover:text-white transition-colors duration-200"
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         {/* Desktop Auth / Profile Section */}
//         <div className="hidden md:flex items-center gap-5">
//           <ThemeToggle />

//           {isPending ? (
//             <span className="text-sm text-white/40">Loading...</span>
//           ) : session ? (
//             <>
//               <span className="text-sm font-semibold text-blue-400 tracking-wide">
//                 Hi, {session.user.name.split(" ")[0]} 
//               </span>

             
//               {session.user.role === "recruiter" ? (
//                 <Link
//                   href="/recruiter"
//                   className="flex items-center gap-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20 active:scale-95"
//                 >
//                   <HiChartBar />
//                   Dashboard
//                 </Link>
//               ) : (
//                 <Link
//                   href="/seeker"
//                   className="flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/20 active:scale-95"
//                 >
//                   <HiUserCircle className="text-lg" />
//                   My Profile
//                 </Link>
//               )}

//               <button
//                 onClick={handleLogout}
//                 className="text-sm font-medium bg-red-600/20 border border-red-500/30 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 href="/login"
//                 className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
//               >
//                 Sign In
//               </Link>
//               <Link
//                 href="/registration"
//                 className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20 active:scale-95"
//               >
//                 Get Started
//               </Link>
//             </>
//           )}
//         </div>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden flex items-center gap-2">
//           <ThemeToggle />
//           <button
//             onClick={toggleMenu}
//             className="text-white text-2xl focus:outline-none p-1"
//             aria-label="Toggle Menu"
//           >
//             {isOpen ? <HiX /> : <HiMenuAlt3 />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Responsive Menu Dropdown */}
//       <div
//         className={`md:hidden absolute top-16 left-0 w-full backdrop-blur-lg bg-black/90 border border-white/10 rounded-2xl p-6 flex flex-col gap-6 shadow-xl transition-all duration-300 origin-top ${
//           isOpen
//             ? "opacity-100 scale-y-100 pointer-events-auto"
//             : "opacity-0 scale-y-95 pointer-events-none"
//         }`}
//       >
//         <div className="flex flex-col gap-4">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.path}
//               onClick={() => setIsOpen(false)}
//               className="text-base font-medium text-white/70 hover:text-white transition-colors duration-200 py-1"
//             >
//               {link.name}
//             </Link>
//           ))}
//         </div>

//         <div className="h-px bg-white/10 w-full" />

//         {/* Mobile Auth / Profile Section */}
//         <div className="flex flex-col gap-3">
//           {!isPending && session ? (
//             <>
//               <span className="text-center text-sm font-semibold text-blue-400 py-2">
//                 Logged in as: {session.user.name}
//               </span>

            
//               {session.user.role === "recruiter" ? (
//                 <Link
//                   href="/recruiter"
//                   onClick={() => setIsOpen(false)}
//                   className="w-full text-center flex items-center justify-center gap-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-colors duration-200"
//                 >
//                   <HiChartBar />
//                   Go to Dashboard
//                 </Link>
//               ) : (
//                 <Link
//                   href="/seeker"
//                   onClick={() => setIsOpen(false)}
//                   className="w-full text-center flex items-center justify-center gap-2 text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-3 rounded-xl transition-colors duration-200"
//                 >
//                   <HiUserCircle className="text-lg" />
//                   My Profile Dashboard
//                 </Link>
//               )}

//               <button
//                 onClick={handleLogout}
//                 className="w-full text-center text-sm font-medium bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition-colors duration-200"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link
//                 href="/login"
//                 onClick={() => setIsOpen(false)}
//                 className="text-center text-sm font-medium text-white border border-white/10 hover:bg-white/5 py-3 rounded-xl transition-colors duration-200"
//               >
//                 Sign In
//               </Link>
//               <Link
//                 href="/registration"
//                 onClick={() => setIsOpen(false)}
//                 className="text-center text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-colors duration-200"
//               >
//                 Get Started
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { HiMenuAlt3, HiX, HiChartBar, HiUserCircle, HiShieldCheck } from "react-icons/hi";
import logo from "../assets/logo.png";
import ThemeToggle from "./ThemeToggle";

import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Browse Jobs", path: "/jobs" },
    { name: "Company", path: "/company" },
    { name: "Pricing", path: "/pricing" },
  ];

  return (
    <nav className="dark fixed top-4 inset-x-0 mx-auto w-[92%] max-w-7xl z-50 text-white">
      <div className="backdrop-blur-md bg-black/40 border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl transition-all duration-300">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={logo}
            alt="HireLoop Logo"
            width={120}
            height={35}
            priority
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className="text-sm font-medium tracking-wide text-white/70 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Auth / Profile Section */}
        <div className="hidden md:flex items-center gap-5">
          <ThemeToggle />

          {isPending ? (
            <span className="text-sm text-white/40">Loading...</span>
          ) : session ? (
            <>
              <span className="text-sm font-semibold text-blue-400 tracking-wide">
                Hi, {session.user.name.split(" ")[0]} 
              </span>

              {/* 🎯 ড্যাশবোর্ড বাটন লজিক (অ্যাডমিনসহ) */}
              {session.user.role === "admin" ? (
                /* ১. যদি ইউজার অ্যাডমিন হয় */
                <Link
                  href="/admin"
                  className="flex items-center gap-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-red-600/20 active:scale-95"
                >
                  <HiShieldCheck className="text-lg" />
                  Admin Panel
                </Link>
              ) : session.user.role === "recruiter" ? (
                /* ২. যদি ইউজার রিক্রুটার হয় */
                <Link
                  href="/recruiter"
                  className="flex items-center gap-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20 active:scale-95"
                >
                  <HiChartBar />
                  Dashboard
                </Link>
              ) : (
                /* ৩. যদি সাধারণ সিকার ইউজার হয় */
                <Link
                  href="/seeker"
                  className="flex items-center gap-2 text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-4 py-2 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/20 active:scale-95"
                >
                  <HiUserCircle className="text-lg" />
                  My Profile
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="text-sm font-medium bg-red-600/20 border border-red-500/30 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition-all duration-200 active:scale-95"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link
                href="/registration"
                className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/20 active:scale-95"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={toggleMenu}
            className="text-white text-2xl focus:outline-none p-1"
            aria-label="Toggle Menu"
          >
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Responsive Menu Dropdown */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full backdrop-blur-lg bg-black/90 border border-white/10 rounded-2xl p-6 flex flex-col gap-6 shadow-xl transition-all duration-300 origin-top ${
          isOpen
            ? "opacity-100 scale-y-100 pointer-events-auto"
            : "opacity-0 scale-y-95 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-white/70 hover:text-white transition-colors duration-200 py-1"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="h-px bg-white/10 w-full" />

        {/* Mobile Auth / Profile Section */}
        <div className="flex flex-col gap-3">
          {!isPending && session ? (
            <>
              <span className="text-center text-sm font-semibold text-blue-400 py-2">
                Logged in as: {session.user.name}
              </span>

              {/* 🎯 মোবাইল ড্রপডাউন বাটন লজিক */}
              {session.user.role === "admin" ? (
                <Link
                  href="/admin"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center flex items-center justify-center gap-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition-colors duration-200"
                >
                  <HiShieldCheck className="text-lg" />
                  Go to Admin Panel
                </Link>
              ) : session.user.role === "recruiter" ? (
                <Link
                  href="/recruiter"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center flex items-center justify-center gap-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-colors duration-200"
                >
                  <HiChartBar />
                  Go to Dashboard
                </Link>
              ) : (
                <Link
                  href="/seeker"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center flex items-center justify-center gap-2 text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-3 rounded-xl transition-colors duration-200"
                >
                  <HiUserCircle className="text-lg" />
                  My Profile Dashboard
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="w-full text-center text-sm font-medium bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl transition-colors duration-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="text-center text-sm font-medium text-white border border-white/10 hover:bg-white/5 py-3 rounded-xl transition-colors duration-200"
              >
                Sign In
              </Link>
              <Link
                href="/registration"
                onClick={() => setIsOpen(false)}
                className="text-center text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition-colors duration-200"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;