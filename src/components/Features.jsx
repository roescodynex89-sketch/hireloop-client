"use client";

import { motion } from "framer-motion";
import { 
  HiMagnifyingGlass, 
  HiChartBar, 
  HiBuildingOffice2, 
  HiBookmark, 
  HiCursorArrowRays, 
  HiDocumentText, 
  HiCpuChip, 
  HiArrowTrendingUp 
} from "react-icons/hi2";

export default function Features() {
 
  const featuresData = [
    {
      icon: <HiMagnifyingGlass className="w-5 h-5" />,
      title: "Smart Search",
      desc: "Find your ideal job with advanced filters.",
    },
    {
      icon: <HiChartBar className="w-5 h-5" />,
      title: "Salary Insights",
      desc: "Get real salary data to negotiate confidently.",
    },
    {
      icon: <HiBuildingOffice2 className="w-5 h-5" />,
      title: "Top Companies",
      desc: "Apply to vetted companies that are hiring.",
    },
    {
      icon: <HiBookmark className="w-5 h-5" />,
      title: "Saved Jobs",
      desc: "Manage apps & favorites on your dashboard.",
    },
    {
      icon: <HiCursorArrowRays className="w-5 h-5" />,
      title: "One-Click Apply",
      desc: "Simplify your job applications for an easier process!",
    },
    {
      icon: <HiDocumentText className="w-5 h-5" />,
      title: "Resume Builder",
      desc: "Create professional resumes with modern templates.",
    },
    {
      icon: <HiCpuChip className="w-5 h-5" />,
      title: "Skill-Based Matching",
      desc: "Discover jobs that match your skills and experience.",
    },
    {
      icon: <HiArrowTrendingUp className="w-5 h-5" />,
      title: "Career Growth Resources",
      desc: "Boost your career with quick interview tips.",
    },
  ];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.5, ease: "easeOut" } 
    },
  };

  return (
    <section className="bg-background text-text-main py-24 px-6 transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Top Badge (✨ FEATURES JOB ✨) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] text-primary uppercase mb-4"
        >
          <span className="text-[10px] text-primary/60">✦</span>
          Features Job
          <span className="text-[10px] text-primary/60">✦</span>
        </motion.div>

        {/* Main Heading (Everything you need to succeed) */}
        <motion.h2
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight text-center max-w-2xl mb-16 leading-tight"
        >
          Everything you need <br /> to succeed
        </motion.h2>

        {/* Features Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 w-full"
        >
          {featuresData.map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="group flex items-start gap-4 p-2 rounded-2xl transition-all duration-300 hover:translate-x-1"
            >
              {/* Left Side: Dark-themed Icon Box with Border */}
              <div className="shrink-0 w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-text-sub group-hover:text-primary group-hover:border-primary/40 group-hover:bg-card-hover transition-all duration-300 shadow-md">
                {feature.icon}
              </div>

              {/* Right Side: Title & Description */}
              <div className="flex flex-col gap-1.5 pt-1">
                <h3 className="text-base font-bold text-text-main group-hover:text-primary transition-colors duration-200">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-sub leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}