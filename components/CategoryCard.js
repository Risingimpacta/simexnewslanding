"use client";

import { motion } from "framer-motion";

export default function CategoryCard({ category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-2xl bg-linear-to-br ${category.color} backdrop-blur-xl border border-white/10 p-6 text-center hover:border-orange-500/30 hover:scale-105 transition-all duration-300 cursor-pointer`}
    >
      <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
        {category.icon}
      </div>
      <h3 className="font-semibold text-white group-hover:text-orange-500 transition-colors">
        {category.name}
      </h3>
    </motion.div>
  );
}