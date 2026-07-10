import React from 'react';

export default function Card({ children, className = '', ...props }) {
  return (
    <div className={`bg-white rounded-3xl border border-slate-100 shadow-sm p-6 md:p-8 transition-all duration-300 hover:shadow-md ${className}`} {...props}>
      {children}
    </div>
  );
}