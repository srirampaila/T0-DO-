import React from 'react';
import { motion } from 'framer-motion';

export default function StatCard({ title, count, icon, trend, gradient }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className={`relative p-6 rounded-2xl border border-theme bg-card overflow-hidden group shadow-glass-sm hover:shadow-glass hover:border-primary/30 transition-all`}
    >
      {/* Decorative background gradient glow */}
      <div className={`absolute -right-10 -top-10 w-28 h-28 bg-gradient-to-br ${gradient} opacity-20 blur-2xl group-hover:opacity-30 group-hover:scale-125 transition-all duration-500 rounded-full`} />

      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-text-muted uppercase tracking-wider">{title}</span>
          <h3 className="text-3xl font-extrabold text-text-base mt-2 tracking-tight">
            {count}
          </h3>
        </div>
        <div className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} text-white shadow-lg`}>
          {icon}
        </div>
      </div>

      {/* Trend footer */}
      {trend && (
        <div className="flex items-center gap-1.5 mt-4 text-xs font-semibold">
          <span className={trend.isPositive ? 'text-success' : 'text-danger'}>
            {trend.value}
          </span>
          <span className="text-text-muted">{trend.label}</span>
        </div>
      )}
    </motion.div>
  );
}
