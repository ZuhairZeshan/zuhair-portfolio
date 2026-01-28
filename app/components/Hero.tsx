"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Github, Linkedin, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center px-6">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl text-center">
        {/* Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-blue-400 tracking-wide uppercase mb-4"
        >
          Hello, I’m Zuhair Zeshan
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-extrabold leading-tight"
        >
          Full-Stack Web Developer <br />
          <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
            & AI Enthusiast
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-gray-400 max-w-2xl mx-auto"
        >
          I design and develop modern, scalable, and interactive web applications
          using MERN stack, Next.js, WordPress, and AI-powered solutions. I focus
          on clean UI, smooth animations, and real-world performance.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mt-8 flex justify-center gap-4 flex-wrap"
        >
          <Link
            href="/projects"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-medium"
          >
            View Projects
          </Link>

          <Link
            href="https://github.com/ZuhairZeshan"
            target="_blank"
            className="px-6 py-3 rounded-xl glass hover:border-blue-400 transition flex items-center gap-2"
          >
            <Github size={18} />
            GitHub
          </Link>

          <Link
            href="https://www.linkedin.com/in/zuhair-zeshan-808119222"
            target="_blank"
            className="px-6 py-3 rounded-xl glass hover:border-blue-400 transition flex items-center gap-2"
          >
            <Linkedin size={18} />
            LinkedIn
          </Link>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-16 flex justify-center"
        >
          <ArrowDown className="animate-bounce text-gray-500" />
        </motion.div>
      </div>
    </section>
  );
}
