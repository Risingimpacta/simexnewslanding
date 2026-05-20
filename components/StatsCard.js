"use client";

import { motion } from "framer-motion";

export default function StatsCard({ stat, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.1 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 md:p-6 text-center group hover:border-orange-500/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
    >
      <stat.icon className="w-8 h-8 text-orange-500 mx-auto mb-3 group-hover:scale-110 transition-transform" />
      <div className="text-2xl md:text-3xl font-bold text-white">{stat.value}</div>
      <div className="text-xs md:text-sm text-gray-500">{stat.label}</div>
      <div className="text-xs text-orange-500/70 mt-1">{stat.change}</div>
    </motion.div>
  );
}