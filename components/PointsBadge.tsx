'use client';

import { Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

interface PointsBadgeProps {
  points: number;
  animated?: boolean;
}

export function PointsBadge({ points, animated = false }: PointsBadgeProps) {
  const content = (
    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-full">
      <Trophy className="w-3.5 h-3.5 text-yellow-600 dark:text-yellow-500" />
      <span className="text-xs font-medium text-yellow-700 dark:text-yellow-400">
        {points.toLocaleString()}
      </span>
    </div>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
