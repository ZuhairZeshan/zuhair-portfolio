"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  description?: string;
  tech?: string[];
  image?: string;
  link: string;
}

export default function ProjectCard({
  title,
  description,
  tech,
  image,
  link,
}: Props) {
  return (
    <motion.a
      href={link}
      target="_blank"
      whileHover={{ y: -8 }}
      className="glass rounded-2xl overflow-hidden p-5 block hover:border-blue-400 transition"
    >
      {image && (
        <div
          className="h-40 bg-cover bg-center rounded-xl mb-4"
          style={{ backgroundImage: `url(${image})` }}
        />
      )}

      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      {description && (
        <p className="text-gray-400 text-sm mb-3">{description}</p>
      )}

      {tech && (
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-full bg-white/10"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </motion.a>
  );
}
