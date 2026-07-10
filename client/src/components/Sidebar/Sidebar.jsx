import React from 'react';
import { Home, User, Code, Briefcase, FileText, Mail } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { icon: <Home style={{ width: '20px', height: '20px' }} />, link: '#home', active: true },
    { icon: <User style={{ width: '20px', height: '20px' }} />, link: '#about' },
    { icon: <Code style={{ width: '20px', height: '20px' }} />, link: '#skills' },
    { icon: <Briefcase style={{ width: '20px', height: '20px' }} />, link: '#projects' },
    { icon: <FileText style={{ width: '20px', height: '20px' }} />, link: '#experience' },
    { icon: <Mail style={{ width: '20px', height: '20px' }} />, link: '#contact' },
  ];

  return (
    <aside style={{ width: '80px', position: 'fixed', left: '0', top: '0', height: '100vh', backgroundColor: '#ffffff', borderRight: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', padding: '32px 0', zIndex: 50, boxSizing: 'border-box' }}>
      <div style={{ width: '40px', height: '40px', backgroundColor: '#e0e7ff', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5', fontWeight: '900', fontSize: '18px' }}>
        T/R
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {navItems.map((item, index) => (
          <a 
            key={index} 
            href={item.link} 
            style={{
              padding: '12px', 
              borderRadius: '12px', 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: item.active ? '#e0e7ff' : 'transparent',
              color: item.active ? '#4f46e5' : '#94a3b8',
              textDecoration: 'none'
            }}
          >
            {item.icon}
          </a>
        ))}
      </nav>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: '#94a3b8' }}>
        <a href="https://www.linkedin.com/in/rohit-kumar-249b44333/" target="_blank" style={{ color: 'inherit', display: 'block', width: '20px', height: '20px' }}>
          <svg style={{ width: '20px', height: '20px' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
       {/* GitHub Anchor Link (Exactly Like LinkedIn Setup) */}
  <a href="https://github.com/mjrohitkr" target="_blank" rel="noreferrer" style={{ color: 'inherit', display: 'block', width: '20px', height: '20px' }}>
    <svg style={{ width: '20px', height: '20px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2 1.5 0 3-1 4-3 1.41-2.26 4.19-1.39 5-1 .15-.81.49-1.39.87-1.72-3.11-.35-6.38-1.55-6.38-6.91.01-1.53.53-2.97 1.5-4-.47-1.09-.44-2.53.11-3.9 0 0 1.15-.35 3.77 1.4a12.42 12.42 0 0 1 6.56 0c2.61-1.75 3.76-1.4 3.76-1.4.56 1.37.59 2.81.12 3.9 1 .1 1.59 1.54 1.59 4.01 0 5.37-3.28 6.55-6.4 6.9.5.43.94 1.28.94 2.58v3.9"></path>
    </svg>
  </a>
      </div>
    </aside>
  );
}