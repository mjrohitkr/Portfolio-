import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ title, desc, tags, image }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
      <div>
        <div className="relative h-44 bg-slate-50 overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-2 rounded-xl text-slate-700 cursor-pointer shadow-sm hover:bg-white transition-all">
            <ExternalLink size={14} />
          </div>
        </div>
        <div className="p-5 space-y-2">
          <h4 className="font-extrabold text-slate-800 text-base tracking-tight">{title}</h4>
          <p className="text-slate-500 text-xs font-medium leading-relaxed">{desc}</p>
        </div>
      </div>
      <div className="p-5 pt-0 flex flex-wrap gap-2">
        {tags.map((tag, idx) => (
          <span key={idx} className="bg-slate-50 text-slate-50 border border-slate-100 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}