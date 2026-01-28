"use client";

import { motion } from "framer-motion";

interface Props {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export default function ExperienceCard({
  role,
  company,
  period,
  description,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="text-xl font-semibold">{role}</h3>
      <p className="text-blue-400">{company}</p>
      <p className="text-sm text-gray-400 mb-4">{period}</p>

      <ul className="list-disc list-inside text-gray-300 space-y-2">
        {description.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </motion.div>
  );
}
