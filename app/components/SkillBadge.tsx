"use client";

import { motion } from "framer-motion";

export default function SkillBadge({ name }: { name: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.08 }}
      className="px-4 py-2 rounded-full glass text-sm cursor-default"
    >
      {name}
    </motion.span>
  );
}
