"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiSearch, HiLocationMarker, HiBriefcase, HiOfficeBuilding, HiUsers, HiHeart } from "react-icons/hi";

import banImg from "../assets/ban.jpg";

export default function Banner() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const fullText = "Find Your Dream Job Today";
  const words = fullText.split(" ");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  useEffect(() => {
    if (currentWordIndex < words.length) {
      const timer = setTimeout(() => {
        setCurrentWordIndex((prev) => prev + 1);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [currentWordIndex, words.length]);

  const trendingPositions = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

  const stats = [
    { id: 1, icon: <HiBriefcase className="h-5 w-5" />, value: "50K", label: "Active Jobs" },
    { id: 2, icon: <HiOfficeBuilding className="h-5 w-5" />, value: "12K", label: "Companies" },
    { id: 3, icon: <HiUsers className="h-5 w-5" />, value: "2M", label: "Job Seekers" },
    { id: 4, icon: <HiHeart className="h-5 w-5" />, value: "97%", label: "Satisfaction Rate" },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    
    <section className="dark relative w-screen bg-black flex flex-col items-center justify-start overflow-hidden pt-36 pb-32 min-h-screen left-1/2 -translate-x-1/2 text-white z-10">
      
     
      <div className="absolute inset-x-0 top-0 w-full h-[90%] pointer-events-none select-none z-0">
        <Image
          src={banImg}
          alt="Space Earth Horizon Background"
          fill
          priority
          className="object-cover object-top opacity-90 scale-110 md:scale-105"
        />
       
        <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-black via-black/95 to-transparent z-10" />
      </div>

      {/* Top Badge */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="inline-flex items-center gap-2 bg-white/4 border border-white/10 backdrop-blur-md px-4 py-1.5 rounded-full mb-6 z-20 text-xs md:text-sm text-white/90 shadow-sm"
      >
        <span className="text-orange-500">🔥</span>
        <span className="font-semibold text-blue-400">50,000+</span> NEW JOBS THIS MONTH
      </motion.div>

      {/* Main Content Area */}
      <div className="text-center max-w-3xl z-20 px-4 mb-8">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight flex flex-wrap justify-center gap-x-3 gap-y-1 min-h-10 md:min-h-30">
          {words.map((word, index) => {
            const isVisible = index < currentWordIndex;
            return (
              <motion.span
                key={index}
                initial={{ opacity: 0 }}
                animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={index >= 2 && index <= 3 ? "text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-teal-400" : "text-white"}
              >
                {word}
              </motion.span>
            );
          })}
        </h1>

        <motion.p 
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.7 }}
          className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed"
        >
          HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
        </motion.p>
      </div>

      {/* Search Bar Container */}
      <motion.div 
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.9 }}
        className="w-full max-w-3xl bg-white/5 backdrop-blur-md border border-white/10 p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-2 shadow-2xl z-20 mb-6 mx-4"
      >
        <div className="w-full flex items-center gap-3 px-4 py-2 border-b border-white/10 md:border-b-0 md:border-r md:border-white/10">
          <HiSearch className="text-blue-500 text-xl shrink-0" />
          <input
            type="text"
            placeholder="Job title, skill or company"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-white text-sm placeholder-blue-400 focus:outline-none"
          />
        </div>

        <div className="w-full flex items-center gap-3 px-4 py-2">
          <HiLocationMarker className="text-blue-500 text-xl shrink-0" />
          <input
            type="text"
            placeholder="Location or Remote"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent text-white text-sm placeholder-blue-400 focus:outline-none"
          />
        </div>

        <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white p-3.5 rounded-xl md:rounded-full flex items-center justify-center transition-all duration-200 active:scale-95 shrink-0 shadow-lg shadow-blue-600/20">
          <HiSearch className="text-xl" />
        </button>
      </motion.div>

      {/* Trending Positions */}
      <motion.div 
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 1.1 }}
        className="flex flex-wrap items-center justify-center gap-3 z-20 mb-32 text-sm px-4"
      >
        <span className="text-gray-200">Trending Position:</span>
        {trendingPositions.map((position, idx) => (
          <button
            key={idx}
            className="bg-white/3 hover:bg-white/8 border border-white/10 text-white px-4 py-1.5 rounded-full transition-all duration-200 text-xs md:text-sm"
          >
            {position}
          </button>
        ))}
      </motion.div>

      {/* Stats Cards Grid */}
      <div className="relative w-full max-w-5xl flex flex-col items-center mt-auto px-6 z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-3xl"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-relaxed tracking-wide">
            Assisting over 15,000 job seekers
            <br />
            find their dream positions.
          </h2>
          <div className="flex items-center justify-center gap-4 text-xs md:text-sm text-gray-400">
            <span className="bg-white/4 px-3 py-1 rounded-full border border-white/10 -rotate-2">Remote Jobs</span>
            <span className="bg-white/4 px-3 py-1 rounded-full border border-white/10">On-site Jobs</span>
          </div>
        </motion.div>

        <div className="grid gap-6 grid-cols-2 lg:grid-cols-4 w-full relative">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/4 p-6 md:p-8 backdrop-blur-xl transition-all duration-300 hover:border-blue-500/40 shadow-xl hover:-translate-y-1"
            >
              <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-blue-600/5 blur-3xl transition-opacity duration-300 group-hover:bg-blue-600/20" />
              <div className="relative z-10 text-gray-400 group-hover:text-blue-400 transition-colors duration-300">
                {stat.icon}
              </div>
              <h3 className="relative z-10 mt-8 text-3xl md:text-5xl font-bold  text-white">
                {stat.value}
              </h3>
              <p className="relative z-10 mt-3 text-sm md:text-base text-gray-300 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}