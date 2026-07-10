import React from 'react';
import Card from '../Common/Card';
import { testimonialsData } from '../../data/testimonials';

export default function Testimonial() {
  const item = testimonialsData[0];

  return (
    <Card className="flex flex-col justify-between h-[calc(100%-5rem)] space-y-6">
      <div className="text-indigo-500 text-4xl font-serif font-black leading-none">“</div>
      <p className="text-slate-600 text-sm italic font-medium leading-relaxed">{item.text}</p>
      
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-full object-cover" />
        <div>
          <h5 className="text-xs font-black text-slate-800">{item.name}</h5>
          <p className="text-[10px] text-slate-400 font-bold">{item.role}</p>
        </div>
      </div>
    </Card>
  );
}