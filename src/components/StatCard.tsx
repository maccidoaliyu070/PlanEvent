import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import * as LucideIcons from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  change: string;
  icon: keyof typeof LucideIcons;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, change, icon, className }) => {
  const Icon = LucideIcons[icon] as React.ElementType;
  const isPositive = change.startsWith('+');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("glass-card p-6 flex flex-col gap-4", className)}
    >
      <div className="flex justify-between items-start">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <span className={cn(
          "text-xs font-medium px-2 py-1 rounded-full",
          isPositive ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
        )}>
          {change}
        </span>
      </div>
      <div>
        <h3 className="text-secondary text-sm font-medium">{label}</h3>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
    </motion.div>
  );
};
