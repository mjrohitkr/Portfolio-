import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import Contact from '../components/Contact/Contact';

// Premium physics engine configuration curves
const springTransition = { type: 'spring', stiffness: 100, damping: 15, mass: 0.8 };
const cubicTransition = { ease: [0.25, 1, 0.5, 1], duration: 0.8 };

export default function Home() {
  const experienceData = [
    { role: 'Full Stack Developer', company: 'Tech Solutions Inc.', duration: '2023 - Present', desc: 'Building scalable web applications using MERN stack and AI technologies.' },
    { role: 'Frontend Developer', company: 'Creative Tech', duration: '2022 - 2023', desc: 'Developed responsive and interactive UI with modern frameworks.' }
  ];

  const metricsData = [
    { value: '1+', label: 'Years Experience' },
    { value: '10+', label: 'Projects Completed' },
    { value: '10+', label: 'Happy Clients' },
    { value: '5★', label: 'Average Rating' }
  ];

  const cardStyle = {
    backgroundColor: '#ffffff',
    borderRadius: '24px',
    border: '1px solid #f1f5f9',
    padding: '24px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
    boxSizing: 'border-box',
    cursor: 'default'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '100px', width: '100%', boxSizing: 'border-box' }}>
      
      {/* SECTION 1: HERO MOUNT COMPONENT WITH INTERNAL ID ANCHOR */}
      <div id="home" style={{ scrollMarginTop: '120px' }}>
        <Hero />
      </div>

      {/* SECTION 2: ABOUT & SKILLS STAGGERED GRID GRID COMPARTMENT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', width: '100%', boxSizing: 'border-box' }}>
        <div id="about" style={{ scrollMarginTop: '120px' }}>
          <About />
        </div>
        <div id="skills" style={{ scrollMarginTop: '120px' }}>
          <Skills />
        </div>
      </div>

      {/* SECTION 3: FEATURED PROJECTS ENGINE SUBSECTION CONTAINER */}
      <div id="projects" style={{ scrollMarginTop: '120px' }}>
        <Projects />
      </div>

      {/* SECTION 4: EXPERIENCE TIMELINE & METRIC BLOCK ASSEMBLER */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15, delayChildren: 0.1 } }
        }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', width: '100%', boxSizing: 'border-box' }}
      >
        
        {/* Left Grid Sidebar Timeline Component */}
        <motion.div 
          id="experience"
          style={{ ...cardStyle, scrollMarginTop: '120px' }}
          whileHover={{ y: -4, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)' }}
          transition={springTransition}
        >
          <h3 style={{ fontSize: '14px', fontWeight: '900', color: '#1e293b', textTransform: 'uppercase', margin: '0 0 24px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>💼 Experience</h3>
          <div style={{ borderLeft: '2px solid #f1f5f9', paddingLeft: '20px', marginLeft: '8px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {experienceData.map((exp, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', width: '10px', height: '10px', backgroundColor: i === 0 ? '#4f46e5' : '#cbd5e1', borderRadius: '50%', left: '-26px', top: '4px', border: '2px solid #ffffff' }}></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                  <span style={{ fontWeight: '800', color: '#1e293b', fontSize: '14px' }}>{exp.role}</span>
                  <span style={{ color: '#94a3b8', fontWeight: '600' }}>{exp.duration}</span>
                </div>
                <p style={{ fontSize: '12px', fontWeight: '700', color: '#4f46e5', margin: '0 0 6px 0' }}>{exp.company}</p>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '0', lineHeight: '1.5' }}>{exp.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Stack Metrics Column and Testimonial bubble */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', justifycontent: 'space-between' }}>
          
          {/* Internal Metrics Flexbox Row mapping metrics dataset */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {metricsData.map((metric, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.05, y: -2 }}
                transition={springTransition}
                style={{ ...cardStyle, padding: '16px', textAlign: 'center' }}
              >
                <div style={{ fontSize: '20px', fontWeight: '900', color: '#4f46e5' }}>{metric.value}</div>
                <div style={{ fontSize: '9px', fontWeight: '800', color: '#94a3b8', textTransform: 'uppercase', marginTop: '4px', letterSpacing: '0.05em' }}>{metric.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Testimonial Review Module Box Component */}
          <motion.div 
            whileHover={{ y: -4, boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)' }}
            transition={springTransition}
            style={{ ...cardStyle, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '24px' }}
          >
            <div style={{ fontSize: '32px', color: '#4f46e5', fontFamily: 'serif', lineHeight: '0', marginTop: '12px' }}>“</div>
            <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#475569', lineHeight: '1.6', margin: '0 0 16px 0', fontWeight: '500' }}>
              Absolutely amazing work! The project was delivered on time with clean code and excellent communication.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#e2e8f0', overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" alt="John Reviewer Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <h5 style={{ fontSize: '12px', fontWeight: '800', color: '#1e293b', margin: '0' }}>John Doe</h5>
                <p style={{ fontSize: '10px', color: '#94a3b8', margin: '0', fontWeight: '600' }}>CEO, Tech Solutions</p>
              </div>
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* SECTION 5: CONTACT CONNECTOR MODULE BLOCK BOX */}
      <div id="contact" style={{ scrollMarginTop: '120px' }}>
        <Contact />
      </div>

    </div>
  );
} 