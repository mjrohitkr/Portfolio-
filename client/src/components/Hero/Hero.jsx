import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
// Explicitly importing from the asset folder path visible in your folder structure
import myProfilePic from '../../image/mypic.JPEG';

const techBadges = [
  { name: 'React.js', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'Express.js', icon: '🚂' },
  { name: 'Tailwind CSS', icon: '🌊' },
  { name: 'JavaScript', icon: '💛' },
];

const fluidSpring = { type: 'spring', stiffness: 100, damping: 15, mass: 0.8 };
const smoothCubic = { ease: [0.25, 1, 0.5, 1], duration: 0.8 };

export default function Hero() {
  return (
    <section id="home" style={{ display: 'flex', flexWrap: 'wrap', gap: '48px', justifyContent: 'space-between', alignItems: 'center', padding: '40px 0', width: '100%', boxSizing: 'border-box' }}>
      
      {/* LEFT CONTENT ENGINE */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
        }}
        style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px', boxSizing: 'border-box' }}
      >
        {/* Availability Badge */}
        <motion.div 
          variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
          transition={fluidSpring}
          whileHover={{ scale: 1.03 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#ecfdf5', color: '#059669', padding: '6px 16px', borderRadius: '9999px', fontSize: '12px', fontWeight: '700' }}
        >
          <span style={{ width: '8px', height: '8px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
          Available for Freelance
        </motion.div>
        
        {/* Title Engine with elastic entry boundaries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', margin: '0' }}>
          <motion.span 
            variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 } }}
            transition={fluidSpring}
            style={{ fontSize: '36px', fontWeight: '900', color: '#0f172a', lineHeight: '1.2' }}
          >
            Hi, I'm
          </motion.span>
          <motion.span 
            variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}
            transition={{ type: 'spring', stiffness: 200, damping: 10 }}
            style={{ fontSize: '56px', fontWeight: '900', color: '#3b82f6', lineHeight: '1.1', marginTop: '-4px' }}
          >
            Rohit
          </motion.span>
        </div>
        
        {/* Subtitles */}
        <motion.div 
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          transition={smoothCubic}
          style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
        >
          <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#1e293b', margin: '0' }}>
            <span style={{ color: '#4f46e5' }}>MERN</span> Stack Developer
          </h2>
          <span style={{ color: '#94a3b8', fontWeight: '600', fontSize: '15px' }}>AI Enthusiast & Problem Solver |</span>
        </motion.div>
        
        <motion.p 
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: 1 }}
          style={{ color: '#64748b', fontSize: '14px', fontWeight: '500', lineHeight: '1.6', margin: '0', maxWidth: '520px' }}
        >
          I build exceptional digital experiences using modern technologies and AI to solve real-world problems.
        </motion.p>
        
        {/* Buttons */}
        <motion.div 
          variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
          transition={fluidSpring}
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingTop: '8px' }}
        >
          <motion.button 
            whileHover={{ scale: 1.05, y: -3, boxShadow: '0 20px 25px -5px rgba(79, 70, 229, 0.3)' }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 12 }}
            style={{ backgroundColor: '#4f46e5', color: '#ffffff', border: 'none', padding: '12px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.2)' }}
          >
            View My Work <ArrowRight size={16} />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, y: -3, backgroundColor: '#f8fafc', borderColor: '#cbd5e1' }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 12 }}
            style={{ backgroundColor: '#ffffff', color: '#334155', border: '1px solid #e2e8f0', padding: '12px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Download size={16} /> Download CV
          </motion.button>
        </motion.div>

        {/* Tech Stack Horizontal Strip */}
        <motion.div 
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          style={{ width: '100%', marginTop: '16px' }}
        >
          <p style={{ fontSize: '10px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', margin: '0 0 12px 0' }}>Tech Stack</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {techBadges.map((tech, i) => (
              <motion.div 
                key={i} 
                variants={{ hidden: { opacity: 0, scale: 0.5 }, visible: { opacity: 1, scale: 1 } }}
                transition={{ type: 'spring', stiffness: 150, damping: 10, delay: i * 0.05 }}
                whileHover={{ scale: 1.15, rotate: [0, -2, 2, 0], transition: { duration: 0.3 } }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#ffffff', padding: '8px 16px', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', cursor: 'default' }}
              >
                <span style={{ fontSize: '14px' }}>{tech.icon}</span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* RIGHT BLOCK - USING STATIC BUNDLED MODULE IMPORT REFERENCE */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{ flex: '1 1 400px', display: 'flex', justifyContent: 'center', position: 'relative', minHeight: '420px', boxSizing: 'border-box' }}
      >
        {/* Profile Avatar Container with hardcoded layout dimensions */}
        <motion.div 
          animate={{ y: [0, -16, 0], rotate: [0, 1, -1, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '35px', width: '320px', height: '320px', borderRadius: '50%', overflow: 'hidden', border: '4px solid #ffffff', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)', backgroundColor: '#e0e7ff', zIndex: 10 }}
        >
          <img 
            src={myProfilePic} 
            alt="Rohit Kumar Sah Profile" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </motion.div>

        {/* Floating Stat Components with Micro Counter Motions */}
        <motion.div 
          animate={{ y: [-8, 8, -8], x: [0, 4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.1, zIndex: 30 }}
          style={{ position: 'absolute', top: '50px', left: '0px', backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 25, cursor: 'pointer' }}
        >
          <div style={{ padding: '6px 10px', backgroundColor: '#e0e7ff', borderRadius: '8px', color: '#4f46e5', fontWeight: '900', fontSize: '15px' }}>2+</div>
          <div style={{ fontSize: '9px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', lineHeight: '1.2' }}>Years<br/>Experience</div>
        </motion.div>

        <motion.div 
          animate={{ y: [8, -8, 8], x: [0, -4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.1, zIndex: 30 }}
          style={{ position: 'absolute', top: '150px', right: '0px', backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 25, cursor: 'pointer' }}
        >
          <div style={{ padding: '6px 10px', backgroundColor: '#d1fae5', borderRadius: '8px', color: '#059669', fontWeight: '900', fontSize: '15px' }}>15+</div>
          <div style={{ fontSize: '9px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', lineHeight: '1.2' }}>Projects<br/>Completed</div>
        </motion.div>

        <motion.div 
          animate={{ x: [-6, 6, -6], y: [4, -4, 4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ scale: 1.1, zIndex: 30 }}
          style={{ position: 'absolute', bottom: '15px', left: '20px', backgroundColor: '#ffffff', padding: '10px 16px', borderRadius: '16px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 25, cursor: 'pointer' }}
        >
          <div style={{ padding: '6px 10px', backgroundColor: '#ffe4e6', borderRadius: '8px', color: '#e11d48', fontWeight: '900', fontSize: '15px' }}>10+</div>
          <div style={{ fontSize: '9px', fontWeight: '900', color: '#94a3b8', textTransform: 'uppercase', lineHeight: '1.2' }}>Happy<br/>Clients</div>
        </motion.div>

      </motion.div>
    </section>
  );
}