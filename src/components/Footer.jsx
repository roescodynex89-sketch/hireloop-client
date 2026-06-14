"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaArrowUp,
} from "react-icons/fa";
import { HiMail, HiLocationMarker } from "react-icons/hi";

import logo from "../assets/logo.png";

export default function Footer() {
  const [email, setEmail] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const footerLinks = {
    content: [
      { name: "Browse Jobs", path: "/jobs" },
      { name: "Companies", path: "/company" },
      { name: "Pricing", path: "/pricing" },
      { name: "Success Stories", path: "/stories" },
    ],
    resources: [
      { name: "Blog", path: "/blog" },
      { name: "Help Center", path: "/help" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Privacy Policy", path: "/privacy" },
    ],
  };

  const socialLinks = [
    { icon: <FaFacebookF />, url: "https://facebook.com", label: "Facebook" },
    { icon: <FaTwitter />, url: "https://twitter.com", label: "Twitter" },
    { icon: <FaLinkedinIn />, url: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FaGithub />, url: "https://github.com", label: "GitHub" },
  ];

  return (
    <footer className="relative bg-card border-t border-border text-text-main transition-colors duration-300 z-20">
      {/* Top Footer / Brand & Newsletter Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* Column 1: Brand Info (4/12 width on LG) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <Link href="/" className="inline-block">
            <Image
              src={logo}
              alt="HireLoop Logo"
              width={130}
              height={40}
              priority
              className="object-contain"
            />
          </Link>
          <p className="text-text-sub text-sm leading-relaxed max-w-sm">
            HireLoop connects top talent with world-class companies. Land your
            next dream role or discover elite professionals to scale your
            business.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-xl bg-card-hover border border-border flex items-center justify-center text-text-sub hover:text-white hover:bg-primary transition-all duration-200 active:scale-95 shadow-sm"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links (2/12 width on LG) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-text-main">
            Explore
          </h4>
          <ul className="flex flex-col gap-2.5">
            {footerLinks.content.map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.path}
                  className="text-sm text-text-sub hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Resources (2/12 width on LG) */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-sm font-bold tracking-wider uppercase text-text-main">
            Resources
          </h4>
          <ul className="flex flex-col gap-2.5">
            {footerLinks.resources.map((link, idx) => (
              <li key={idx}>
                <Link
                  href={link.path}
                  className="text-sm text-text-sub hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact & Newsletter (4/12 width on LG) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-text-main">
              Stay Updated
            </h4>
            <p className="text-sm text-text-sub leading-relaxed">
              Subscribe to our newsletter for latest jobs and career advice.
            </p>
            {/* Newsletter Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Subscribed: ${email}`);
                setEmail("");
              }}
              className="flex items-center gap-2 bg-card-hover border border-border p-1.5 rounded-xl w-full max-w-md focus-within:border-primary transition-colors duration-200"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent text-sm text-text-main placeholder-text-sub focus:outline-none px-3 py-2 w-full"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors duration-200 whitespace-nowrap active:scale-95"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Micro Contact Information */}
          <div className="flex flex-col gap-2 text-xs text-text-sub">
            <div className="flex items-center gap-2">
              <HiLocationMarker className="text-primary text-sm" />
              <span>Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center gap-2">
              <HiMail className="text-primary text-sm" />
              <span>support@hireloop.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer / Copyright & Scroll to Top */}
      <div className="border-t border-border bg-card-hover/30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright Text */}
          <p className="text-xs text-text-sub text-center sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-semibold text-text-main">HireLoop</span>. All
            rights reserved. Developed with ❤️.
          </p>

          {/* Scroll To Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 bg-card border border-border rounded-xl flex items-center justify-center text-text-sub hover:text-primary hover:border-primary transition-all duration-200 shadow-sm"
            aria-label="Scroll to top"
          >
            <FaArrowUp className="text-sm" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
