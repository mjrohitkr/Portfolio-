import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';

const skillsDataset = [
  { name: 'React.js', percentage: 90, color: '#3B82F6' },
  { name: 'Node.js', percentage: 85, color: '#10B981' },
  { name: 'MongoDB', percentage: 80, color: '#059669' },
  { name: 'Express.js', percentage: 85, color: '#4B5563' },
  { name: 'Tailwind CSS', percentage: 75, color: '#06B6D4' },
  { name: 'JavaScript', percentage: 80, color: '#F59E0B' },
];

export default function Skills() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.1 }}
      style={{ backgroundColor: '#ffffff', borderRadius: '24px', border: '1px solid #f1f5f9', padding: '32px', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.05)', width: '100%', boxSizing: 'border-box' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4f46e5', fontWeight: '900', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <Code style={{ width: '18px', height: '18px' }} /> My Skills
        </div>
        <button style={{ fontSize: '12px', fontWeight: '800', color: '#4f46e5', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>View All Skills</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '24px', textAlign: 'center' }}>
        {skillsDataset.map((skill, i) => {
          const radius = 34;
          const strokeWidth = 5;
          const circumference = 2 * Math.PI * radius;

          return (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.1, y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
            >
              <div style={{ position: 'relative', width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg style={{ width: '80px', height: '80px', transform: 'rotate(-90deg)', display: 'block' }}>
                  <circle cx="40" cy="40" r={radius} stroke="#F1F5F9" strokeWidth={strokeWidth} fill="none" />
                  
                  {/* High-fidelity fluid vector sweep engine */}
                  <motion.circle 
                    cx="40" 
                    cy="40" 
                    r={radius} 
                    stroke={skill.color} 
                    strokeWidth={strokeWidth} 
                    fill="none"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: circumference * (1 - skill.percentage / 100) }}
                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.08 * i }}
                    strokeLinecap="round"
                  />
                </svg>
                {/* Elastic scaling counter text indicator */}
                <motion.span 
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + (i * 0.05), type: 'spring' }}
                  style={{ position: 'absolute', fontSize: '14px', fontWeight: '900', color: '#1e293b' }}
                >
                  {skill.percentage}%
                </motion.span>
              </div>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>{skill.name}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}