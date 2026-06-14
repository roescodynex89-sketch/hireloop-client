
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import Providers from "./providers";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "HireLoop - Find Your Dream Job Today",
//   description: "HireLoop connects top talent with world-class companies.",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html
//       lang="en"
//       suppressHydrationWarning
//       className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
//     >
//       <body className="min-h-full flex flex-col font-sans">
//         <Providers>
//           <Navbar />

//           {children}

//           <Footer />
//         </Providers>
//       </body>
//     </html>
//   );
// }



// 🌟 মেটাডাটা ও ক্লায়েন্ট লজিক একসাথে রাখার জন্য আমরা নিচে আলাদা করে ক্লায়েন্ট পার্ট হ্যান্ডেল করব
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers.jsx";
import LayoutContent from "@/components/LayoutContent"; // 🌟 এই নতুন পার্টটুকু নিচে ডিফাইন করা আছে

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 🔒 আপনার মেটাডাটা সার্ভার সাইডেই পারফেক্টলি থাকবে, কোনো এরর আসবে না
export const metadata = {
  title: "HireLoop - Find Your Dream Job Today",
  description: "HireLoop connects top talent with world-class companies.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <Providers>
          {/* 🌟 এখানে আমরা লেআউট কন্টেন্ট পাস করে দিচ্ছি যা পাথ ডিটেক্ট করবে */}
          <LayoutContent>{children}</LayoutContent>
        </Providers>
      </body>
    </html>
  );
}