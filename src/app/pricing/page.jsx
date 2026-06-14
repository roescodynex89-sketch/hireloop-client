
"use client";

import { useState } from "react";
import { HiCheck, HiSparkles } from "react-icons/hi";
import { useSession } from "@/lib/auth-client";

export default function PricingPage() {
  const [isRecruiter, setIsRecruiter] = useState(false);
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);

  // --- 💼 Job Seeker Plans Data ---
  const seekerPlans = [
    {
      title: "Free",
      price: "$0",
      priceId: null,
      period: "/forever",
      description: "Perfect for getting started and exploring openings.",
      features: [
        "Browse & save up to 10 jobs",
        "Apply to up to 3 jobs per month",
        "Basic candidate profile",
        "Standard email alerts",
      ],
      buttonText: "Get Started",
      isPopular: false,
    },
    {
      title: "Pro",
      price: "$19",
      priceId: "price_1ThAC8Am4G5oPHojPQ73bsTk", // ← Stripe Dashboard থেকে price_ ID বসাও
      period: "/month",
      description: "For serious candidates looking to boost their search.",
      features: [
        "Apply to up to 30 jobs per month",
        "Unlimited saved jobs",
        "Advanced application tracking",
        "Detailed salary insights",
      ],
      buttonText: "Upgrade to Pro",
      isPopular: true,
    },
    {
      title: "Premium",
      price: "$39",
      priceId: "price_1ThAC8Am4G5oPHojPQ73bsTk", // ← Stripe Dashboard থেকে price_ ID বসাও
      period: "/month",
      description: "Ultimate access and maximum visibility to companies.",
      features: [
        "Everything in Pro",
        "Unlimited job applications",
        "Profile boost to recruiters",
        "Early access to new jobs",
        "24/7 Priority support",
      ],
      buttonText: "Go Premium",
      isPopular: false,
    },
  ];

  // --- 🏢 Recruiter Plans Data ---
  const recruiterPlans = [
    {
      title: "Free",
      price: "$0",
      priceId: null,
      period: "/forever",
      description: "Great for a company's first year of hiring.",
      features: [
        "Up to 3 active job posts",
        "Basic applicant management",
        "Standard listing visibility",
      ],
      buttonText: "Start Posting",
      isPopular: false,
    },
    {
      title: "Growth",
      price: "$49",
      priceId: "prod_UgWQq4w2zbvfhQ", // ← Stripe Dashboard থেকে price_ ID বসাও
      period: "/month",
      description: "For growing teams needing better tracking.",
      features: [
        "Up to 10 active job posts",
        "Full applicant tracking system (ATS)",
        "Basic hiring analytics",
        "Standard email support",
      ],
      buttonText: "Choose Growth",
      isPopular: true,
    },
    {
      title: "Enterprise",
      price: "$149",
      priceId: "prod_UgWQq4w2zbvfhQ", // ← Stripe Dashboard থেকে price_ ID বসাও
      period: "/month",
      description: "Full-scale solution for high-volume recruitment.",
      features: [
        "Up to 50 active job posts",
        "Advanced analytics dashboard",
        "Featured job listings (Top view)",
        "Team collaboration accounts",
        "Custom company branding",
        "Dedicated priority support",
      ],
      buttonText: "Contact Enterprise",
      isPopular: false,
    },
  ];

  const activePlans = isRecruiter ? recruiterPlans : seekerPlans;

  const handleUpgrade = async (priceId, planName) => {
    if (!priceId) return;

    setLoading(true);
    const res = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        priceId,
        planName,
        userId: session?.user?.id,
      }),
    });

    const { url } = await res.json();
    if (url) window.location.href = url;
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] pt-32 pb-20 text-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* 🎯 হেডার টেক্সট সেকশন */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
            Simple, Transparent Pricing
          </h1>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Choose the perfect plan tailored to your needs, whether you are looking for a job or building a world-class team.
          </p>
        </div>

    
        <div className="flex justify-center items-center pt-4">
          <div className="bg-[#161b26] p-1.5 rounded-full border border-white/10 flex items-center relative w-72 h-12 shadow-inner">
            <button
              onClick={() => setIsRecruiter(false)}
              className={`flex-1 text-xs font-bold uppercase tracking-wider rounded-full py-2 z-10 transition-all duration-300 ${
                !isRecruiter ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              Job Seekers
            </button>
            <button
              onClick={() => setIsRecruiter(true)}
              className={`flex-1 text-xs font-bold uppercase tracking-wider rounded-full py-2 z-10 transition-all duration-300 ${
                isRecruiter ? "text-white" : "text-gray-500 hover:text-gray-300"
              }`}
            >
              Recruiters
            </button>
            <div
              className={`absolute top-1 bottom-1 left-1 bg-blue-600 rounded-full w-[138px] transition-all duration-300 ease-out shadow-lg shadow-blue-600/30 ${
                isRecruiter ? "translate-x-[140px]" : "translate-x-0"
              }`}
            />
          </div>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          {activePlans.map((plan, index) => (
            <div
              key={index}
              className={`bg-[#161b26] border rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 relative group hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/5 ${
                plan.isPopular
                  ? "border-blue-500 ring-2 ring-blue-500/20 md:-translate-y-2 bg-[#1a2130]"
                  : "border-white/5"
              }`}
            >
              {plan.isPopular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-[10px] uppercase font-black px-3.5 py-1 rounded-full flex items-center gap-1 shadow-lg shadow-blue-600/30">
                  <HiSparkles className="text-amber-400 animate-pulse" /> Most Popular
                </span>
              )}

              <div className="space-y-4">
                <h3 className={`text-xl font-bold ${plan.isPopular ? "text-blue-400" : "text-gray-100"}`}>
                  {plan.title}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                  <span className="text-gray-500 text-sm font-medium">{plan.period}</span>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed min-h-[32px]">
                  {plan.description}
                </p>
                <hr className="border-white/10 pt-2" />

                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 leading-tight">
                      <HiCheck className={`mt-0.5 shrink-0 ${plan.isPopular ? "text-blue-400" : "text-emerald-400"}`} size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ✅ Fixed Button — onClick + disabled যোগ হয়েছে */}
              <div className="pt-8">
                <button
                  onClick={() => handleUpgrade(plan.priceId, plan.title.toLowerCase())}
                  disabled={loading && !!plan.priceId}
                  className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 active:scale-95 shadow-md disabled:opacity-50 disabled:cursor-not-allowed ${
                    plan.isPopular
                      ? "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/5"
                  }`}
                >
                  {loading && plan.priceId ? "Processing..." : plan.buttonText}
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}