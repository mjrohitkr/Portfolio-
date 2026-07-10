import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyles = 'px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm';
  
  const variants = {
    primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200',
    secondary: 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
    accent: 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}