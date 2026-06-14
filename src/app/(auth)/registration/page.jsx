"use client";

import { useForm } from "react-hook-form";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";

import {
  HiMail,
  HiLockClosed,
  HiUser,
  HiEye,
  HiEyeOff,
  HiBriefcase,
} from "react-icons/hi";
import { authClient } from "@/lib/auth-client";

import { useRouter } from "next/navigation";

export default function RegistrationPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      role: "seeker",
    },
  });

  const selectedRole = watch("role");

  const onSubmit = async (data) => {
    setLoading(true);
    setAuthError("");
    try {
      const response = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: data.name,
        role: data.role,
      });

      if (response?.error) {
        setAuthError(
          response.error.message || "Registration failed. Try again.",
        );
      } else {
        if (data.role === "recruiter") {
          router.push("/recruiter");
        } else {
          router.push("/seeker");
        }
      }
    } catch (err) {
      setAuthError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",

        callbackURL: "/seeker",
      });
    } catch (err) {
      setAuthError("Google login failed.");
    }
  };

  return (
    <section className="bg-[#0b0e14] mt-20 text-white min-h-screen flex items-center justify-center py-12 px-4 select-none relative overflow-hidden">
      {/* Background ambient glow matching your globe planet style */}
      <div className="absolute top-[-20%] left-[-10%] w-125 h-125 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-125 h-125 bg-teal-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md bg-[#161b26] border border-white/8 p-8 rounded-3xl shadow-2xl relative z-10 backdrop-blur-xl"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white bg-clip-text">
            Create an Account
          </h2>
          <p className="text-sm text-gray-400 mt-2">
            Join HireLoop to discover dream positions.
          </p>
        </div>

        {authError && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl mb-5 text-center font-medium">
            {authError}
          </div>
        )}

        {/* Social Register */}
        <button
          onClick={handleGoogleLogin}
          type="button"
          className="w-full bg-white/3 border border-white/8 hover:bg-white/8 text-white py-3 px-4 rounded-xl font-medium text-sm flex items-center justify-center gap-3 transition-all duration-200 active:scale-95 mb-6 shadow-sm"
        >
          <FcGoogle className="text-xl" />
          <span>Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-1px bg-white/8" />
          <span className="text-[11px] text-gray-500 px-3 uppercase tracking-widest font-semibold">
            Or register with email
          </span>
          <div className="flex-1 h-px bg-white/8" />
        </div>

        {/* Form Start */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
         
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Registration Type
            </label>
            <div className="relative flex items-center">
              <HiBriefcase className="absolute left-4 text-gray-500 text-lg" />
              <select
                {...register("role", { required: "Role is required" })}
                className="w-full bg-[#1e2533] border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/60 transition-all cursor-pointer appearance-none"
              >
                <option value="seeker" className="bg-[#161b26]">
                  Job Seeker{" "}
                </option>
                <option value="recruiter" className="bg-[#161b26]">
                  Recruiter{" "}
                </option>
              </select>

              <div className="pointer-events-none absolute right-4 text-gray-500 text-xs">
                ▼
              </div>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Full Name
            </label>
            <div className="relative flex items-center">
              <HiUser className="absolute left-4 text-gray-500 text-lg" />
              <input
                type="text"
                placeholder="John Doe"
                {...register("name", { required: "Name is required" })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 focus:bg-white/4 transition-all"
              />
            </div>
            {errors.name && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.name.message}
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Email Address
            </label>
            <div className="relative flex items-center">
              <HiMail className="absolute left-4 text-gray-500 text-lg" />
              <input
                type="email"
                placeholder="name@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 focus:bg-white/4 transition-all"
              />
            </div>
            {errors.email && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.email.message}
              </span>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Password
            </label>
            <div className="relative flex items-center">
              <HiLockClosed className="absolute left-4 text-gray-500 text-lg" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full bg-white/2 border border-white/8 rounded-xl py-3 pl-11 pr-12 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/60 focus:bg-white/4 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 text-gray-500 hover:text-white transition-colors text-lg"
              >
                {showPassword ? <HiEyeOff /> : <HiEye />}
              </button>
            </div>
            {errors.password && (
              <span className="text-xs text-red-400 mt-1.5 block font-medium">
                {errors.password.message}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none mt-4 shadow-lg shadow-blue-600/20"
          >
            {loading
              ? "Creating Account..."
              : `Register as ${selectedRole === "recruiter" ? "Recruiter" : "Job Seeker"}`}
          </button>
        </form>

        {/* Bottom Redirect */}
        <p className="text-sm text-gray-400 text-center mt-8">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-blue-400 font-semibold hover:underline transition-colors"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
