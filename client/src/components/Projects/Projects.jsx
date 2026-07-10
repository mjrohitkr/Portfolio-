import React from 'react';
import { motion } from 'framer-motion';

const projectsDataset = [
  {
    title: 'AI Posture Correction',
    desc: 'Real-time posture detection using AI and OpenCV framework.',
    tags: ['MERN', 'AI/ML'],
    image: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'Spice E-Commerce',
    desc: 'Full-featured e-commerce platform for Rupesha Spices marketing structures.',
    tags: ['MERN', 'E-Commerce'],
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'Authentication System',
    desc: 'Secure dual layer validation with JWT & Role-based access controls.',
    tags: ['MERN', 'Auth'],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80'
  },
  {
    title: 'AI Fitness Tracker',
    desc: 'Deep analytics engine with personalized daily advice cards.',
    tags: ['MERN', 'AI/ML'],
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=400&q=80'
  }
];

export default function Projects() {
  return (
    <section id="projects" style={{ width: '100%', boxSizing: 'border-box' }}>
      
      {/* Animated Sub-header Header Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px' }}
      >
        <div>
          <div style={{ width: '10px', height: '10px', backgroundColor: '#4f46e5', borderRadius: '50%', marginBottom: '8px' }}></div>
          <h3 style={{ fontSize: '24px', fontWeight: '900', color: '#0f172a', margin: '0' }}>Featured Projects</h3>
        </div>
        <motion.span whileHover={{ x: 5 }} style={{ fontSize: '14px', fontWeight: '700', color: '#4f46e5', cursor: 'pointer' }}>View All Projects →</motion.span>
      </motion.div>

      {/* Grid Container executing parent level stagger animation hooks */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
        }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}
      >
        {projectsDataset.map((project, i) => (
          <motion.div 
            key={i} 
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.08)' }}
            style={{ 
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              border: '1px solid #f1f5f9',
              overflow: 'hidden', 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'space-between',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.01)',
              boxSizing: 'border-box'
            }}
          >
            <div>
              {/* Image Frame with zooming effect */}
              <div style={{ width: '100%', height: '180px', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
                <motion.img 
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>
              <div style={{ padding: '20px' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '800', color: '#1e293b', margin: '0 0 8px 0' }}>{project.title}</h4>
                <p style={{ fontSize: '12px', color: '#64748b', lineHeight: '1.5', margin: '0' }}>{project.desc}</p>
              </div>
            </div>
            
            <div style={{ padding: '0 20px 20px 20px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {project.tags.map((tag, tIndex) => (
                <span key={tIndex} style={{ fontSize: '10px', fontWeight: '700', color: '#4f46e5', backgroundColor: '#eef2ff', padding: '4px 10px', borderRadius: '6px', transform: 'none' }}>{tag}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}