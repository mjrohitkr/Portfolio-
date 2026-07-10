import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const linkStyle = {
    textDecoration: 'none',
    color: '#475569',
    fontSize: '14px',
    fontWeight: '600',
    padding: '4px 0',
    position: 'relative'
  };

  return (
    <motion.header 
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '20px 24px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: 'rgba(255, 255, 255, 0.85)', 
        backdropFilter: 'blur(12px)', 
        position: 'sticky', 
        top: '0', 
        zIndex: 40, 
        borderBottom: '1px solid #f1f5f9', 
        boxSizing: 'border-box' 
      }}
    >
      <motion.div 
        whileHover={{ scale: 1.05 }}
        style={{ fontWeight: '900', fontSize: '20px', color: '#4f46e5', letterSpacing: '-0.02em', cursor: 'pointer' }}
      >
        {"</> Techrohit"}
      </motion.div>
      
      <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item, idx) => (
          <motion.a 
            key={idx}
            href={`#${item.toLowerCase()}`} 
            whileHover={{ color: '#4f46e5', y: -1 }}
            style={item === 'Home' ? { ...linkStyle, color: '#4f46e5', borderBottom: '2px solid #4f46e5' } : linkStyle}
          >
            {item}
          </motion.a>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <motion.button 
          whileHover={{ scale: 1.2, rotate: 15 }}
          style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '16px' }}
        >
          ☀️
        </motion.button>
        
        <motion.a 
          href="#contact" 
          whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 20px rgba(79, 70, 229, 0.4)' }}
          whileTap={{ scale: 0.95 }}
          style={{ 
            textDecoration: 'none', 
            backgroundColor: '#4f46e5', 
            color: '#ffffff', 
            padding: '10px 22px', 
            borderRadius: '9999px', 
            fontSize: '13px', 
            fontWeight: '700', 
            boxShadow: '0 4px 10px rgba(79, 70, 229, 0.2)',
            display: 'inline-block'
          }}
        >
          Let's Talk
        </motion.a>
      </div>
    </motion.header>
  );
}