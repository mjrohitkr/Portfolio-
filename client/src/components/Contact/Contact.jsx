import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      id="contact" 
      style={{ backgroundColor: '#ffffff', borderRadius: '24px', border: '1px solid #f1f5f9', padding: '32px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.01)', width: '100%', boxSizing: 'border-box' }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px', alignItems: 'center' }}>
        
        {/* Left Side Content Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
          <h3 style={{ fontSize: '28px', fontWeight: '900', color: '#0f172a', margin: '0', trackingTight: '-0.02em' }}>Let's Work Together</h3>
          <p style={{ color: '#64748b', fontSize: '14px', fontWeight: '500', lineHeight: '1.6', margin: '0' }}>
            I'm currently available for freelance projects and exciting opportunities.
          </p>
          <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
            <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} style={{ padding: '10px 22px', border: 'none', backgroundColor: '#4f46e5', color: '#fff', borderRadius: '12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 6px rgba(79, 70, 229, 0.2)' }}>Hire Me</motion.button>
            <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} style={{ padding: '10px 22px', border: '1px solid #e2e8f0', backgroundColor: '#fff', color: '#475569', borderRadius: '12px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}>Send Email</motion.button>
          </div>
        </div>

        {/* Center Animated Character Loop */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0], y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: '128px', height: '128px', backgroundColor: '#f1f5f9', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px', userSelect: 'none', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}
          >
            👨‍💻
          </motion.div>
        </div>

        {/* Right Info Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13px', fontWeight: '700', color: '#475569' }}>
          <p style={{ color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '10px', fontWeight: '900', margin: '0 0 8px 0' }}>Get In Touch</p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#94a3b8', display: 'flex', alignItems: 'center' }}><Mail size={14} /></div>
            <span>mjrohitkr@gmail.com</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#94a3b8', display: 'flex', alignItems: 'center' }}><Phone size={14} /></div>
            <span>+91 9919910390</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ padding: '8px', backgroundColor: '#f8fafc', borderRadius: '12px', color: '#94a3b8', display: 'flex', alignItems: 'center' }}><MapPin size={14} /></div>
            <span>India, Delhi</span>
          </div>
          
          {/* Linked Inline Fixed Width Social SVGs with bounce animation paths */}
          <div style={{ display: 'flex', gap: '16px', paddingTop: '8px', color: '#94a3b8' }}>
            <motion.a href="https://www.linkedin.com/in/rohit-kumar-249b44333/" whileHover={{ scale: 1.2, color: '#4f46e5' }} style={{ color: 'inherit', textDecoration: 'none', display: 'inline-block', width: '16px', height: '16px' }}>
              <svg style={{ width: '16px', height: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2, color: '#4f46e5' }} style={{ color: 'inherit', textDecoration: 'none', display: 'inline-block', width: '16px', height: '16px' }}>
              <svg style={{ width: '16px', height: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v4"></path><path d="M9 18c-4.51 2-5-2-7-2 1.5 0 3-1 4-3 1.41-2.26 4.19-1.39 5-1 .15-.81.49-1.39.87-1.72-3.11-.35-6.38-1.55-6.38-6.91.01-1.53.53-2.97 1.5-4-.47-1.09-.44-2.53.11-3.9 0 0 1.15-.35 3.77 1.4a12.42 12.42 0 0 1 6.56 0c2.61-1.75 3.76-1.4 3.76-1.4.56 1.37.59 2.81.12 3.9 1 .1 1.59 1.54 1.59 4.01 0 5.37-3.28 6.55-6.4 6.9.5.43.94 1.28.94 2.58v3.9"></path></svg>
            </motion.a>
            <motion.a href="#" whileHover={{ scale: 1.2, color: '#4f46e5' }} style={{ color: 'inherit', textDecoration: 'none', display: 'inline-block', width: '16px', height: '16px' }}>
              <svg style={{ width: '16px', height: '16px', display: 'block' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </motion.a>
          </div>
        </div>

      </div>
    </motion.div>
  );
}