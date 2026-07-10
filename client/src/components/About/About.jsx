import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{ 
        y: -6, 
        scale: 1.01,
        boxShadow: '0 30px 60px -15px rgba(0,0,0,0.08), 0 15px 30px -10px rgba(79, 70, 229, 0.04)' 
      }}
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        border: '1px solid #f1f5f9',
        padding: '32px',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        cursor: 'default'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontWeight: '900', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <span style={{ fontSize: '16px' }}>👤</span> About Me
        </div>
        <p style={{ color: '#475569', fontSize: '14px', fontWeight: '500', lineHeight: '1.6', margin: '0' }}>
          I'm a passionate MERN Stack Developer who loves building innovative web applications and AI-powered solutions. 
          I enjoy turning complex problems into simple, beautiful, and intuitive designs.
        </p>
      </div>
      
      <motion.button 
        whileHover={{ backgroundColor: '#4f46e5', color: '#ffffff', borderColor: '#4f46e5', scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        style={{
          marginTop: '24px',
          width: '100%',
          padding: '12px',
          border: '1px solid #e2e8f0',
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          fontSize: '13px',
          fontWeight: '700',
          color: '#475569',
          cursor: 'pointer',
          transition: 'color 0.2s, background-color 0.2s, border-color 0.2s'
        }}
      >
        More About Me
      </motion.button>
    </motion.div>
  );
}