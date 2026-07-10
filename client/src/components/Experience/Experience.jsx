import React from 'react';
import { FileText } from 'lucide-react';
import Card from '../Common/Card';
import { experienceData } from '../../data/experience';

export default function Experience() {
  return (
    <Card id="experience" className="space-y-6 h-full">
      <h3 className="text-base font-black text-slate-800 flex items-center gap-2 uppercase tracking-wider">
        <FileText size={18} className="text-indigo-600" /> Experience
      </h3>
      
      <div className="relative border-l-2 border-slate-100 pl-6 ml-2 space-y-8">
        {experienceData.map((exp, i) => (
          <div key={i} className="relative">
            <span className={`absolute -left-[31px] top-1 w-3 h-3 rounded-full ring-4 ${
              i === 0 ? 'bg-indigo-600 ring-indigo-50' : 'bg-slate-300 ring-slate-50'
            }`}></span>
            <div className="flex justify-between items-start text-xs mb-1">
              <h4 className="font-extrabold text-slate-800 text-sm tracking-tight">{exp.role}</h4>
              <span className="text-slate-400 font-bold">{exp.duration}</span>
            </div>
            <p className="text-xs text-indigo-600 font-bold mb-2">{exp.company}</p>
            <p className="text-slate-500 text-[11px] font-medium leading-relaxed">{exp.desc}</p>
          </div>
        ))}
      </div>
      <button className="w-full text-center text-xs font-black text-indigo-600 hover:underline pt-2 block">
        View Full Resume
      </button>
    </Card>
  );
}