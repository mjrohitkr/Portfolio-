import React from 'react';

export default function SkillCard({ name, percentage, color }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - percentage / 100);

  return (
    <div className="flex flex-col items-center space-y-2 group">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle cx="40" cy="40" r={radius} stroke="#F1F5F9" strokeWidth="6" fill="transparent" />
          <circle 
            cx="40" cy="40" r={radius} stroke={color || '#3B82F6'} strokeWidth="6" fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset} 
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <span className="absolute text-sm font-black text-slate-800">{percentage}%</span>
      </div>
      <span className="text-xs font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">{name}</span>
    </div>
  );
}