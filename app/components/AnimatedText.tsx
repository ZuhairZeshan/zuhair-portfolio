"use client";

import { motion } from "framer-motion";

interface Props {
  text: string;
}

export default function AnimatedText({ text }: Props) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-4xl md:text-6xl font-bold text-center"
    >
      <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
        {text}
      </span>
    </motion.h1>
  );
}
