import React from 'react';

export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="space-y-2 mb-8">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-pulse"></span>
        <h3 className="text-xs uppercase tracking-widest font-extrabold text-slate-400">{subtitle}</h3>
      </div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">{title}</h2>
    </div>
  );
}