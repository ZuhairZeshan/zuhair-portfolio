"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-32 text-center">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold mb-6"
      >
        Let’s Work Together<span className="text-blue-500">.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-400 max-w-xl mx-auto mb-12"
      >
        I’m open to full-time roles, freelance projects, and international
        collaborations in Web Development and AI-powered applications.
      </motion.p>

      <div className="flex justify-center gap-6 flex-wrap">
        <a
          href="mailto:zuhairzeshan60@gmail.com"
          className="glass px-6 py-3 rounded-xl flex items-center gap-2 hover:border-blue-400 transition"
        >
          <Mail size={18} />
          Email Me
        </a>

        <a
          href="https://github.com/ZuhairZeshan"
          target="_blank"
          className="glass px-6 py-3 rounded-xl flex items-center gap-2 hover:border-blue-400 transition"
        >
          <Github size={18} />
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/zuhair-zeshan-808119222"
          target="_blank"
          className="glass px-6 py-3 rounded-xl flex items-center gap-2 hover:border-blue-400 transition"
        >
          <Linkedin size={18} />
          LinkedIn
        </a>
      </div>
    </section>
  );
}
