import React from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#F8FAFC', color: '#1E293B', fontFamily: 'sans-serif', display: 'flex', width: '100%', boxSizing: 'border-box' }}>
      <Sidebar />

      {/* Dynamic Content Frame with absolute layout margins */}
      <div style={{ flex: 1, paddingLeft: '80px', display: 'flex', flexDirection: 'column', minHeight: '100vh', boxSizing: 'border-box' }}>
        <Navbar />
        
        <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '32px 24px', boxSizing: 'border-box' }}>
          <Home />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}