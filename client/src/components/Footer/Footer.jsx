import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '24px', 
        borderTop: '1px solid #f1f5f9', 
        display: 'flex', 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        fontSize: '11px', 
        fontWeight: '700', 
        color: '#94a3b8', 
        textTransform: 'uppercase', 
        letterSpacing: '0.05em',
        boxSizing: 'border-box'
      }}
    >
      <p style={{ margin: '0' }}> Rhine © {new Date().getFullYear()} Rohit Kumar. All rights reserved.</p>
      <p style={{ margin: '0', textTransform: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
        Built with <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.2, repeat: Infinity }} style={{ color: '#ef4444', display: 'inline-block' }}>❤️</motion.span> using MERN Stack
      </p>
    </motion.footer>
  );
}