import React from 'react';

export default function Stats() {
  const statistics = [
    { value: '2+', label: 'Years Experience' },
    { value: '15+', label: 'Projects Completed' },
    { value: '10+', label: 'Happy Clients' },
    { value: '5★', label: 'Average Rating' }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {statistics.map((stat, idx) => (
        <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-center">
          <div className="text-2xl font-black text-indigo-600">{stat.value}</div>
          <div className="text-[9px] font-black text-slate-400 uppercase mt-1 tracking-wider">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}