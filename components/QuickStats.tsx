import React from 'react';
import { Stat } from '../types';

interface QuickStatsProps {
  stats: Stat[];
}

const QuickStats: React.FC<QuickStatsProps> = ({ stats }) => {
  return (
    <section className="grid grid-cols-2 gap-4">
      {stats.map((stat) => (
        <div key={stat.id} className="bg-surface-dark p-4 rounded-2xl border border-white/5 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div className={`size-10 rounded-full ${stat.bgClass} flex items-center justify-center ${stat.colorClass}`}>
              <span className="material-symbols-outlined">{stat.icon}</span>
            </div>
            {stat.trend && (
              <span className="text-xs text-green-400 font-bold flex items-center gap-1" dir="ltr">
                {stat.trend} <span className="material-symbols-outlined text-sm">{stat.trendDirection === 'up' ? 'trending_up' : 'trending_down'}</span>
              </span>
            )}
          </div>
          <div>
            <span className="text-2xl font-bold text-white block">{stat.value}</span>
            <span className="text-xs text-gray-400">{stat.label}</span>
          </div>
        </div>
      ))}
    </section>
  );
};

export default QuickStats;