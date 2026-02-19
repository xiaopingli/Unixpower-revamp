
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import Gallery from './pages/Gallery';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<div className="min-h-screen flex items-center justify-center bg-gray-50"><div className="text-center p-12 bg-white shadow-xl rounded-lg max-w-lg">
            <h1 className="text-3xl font-black text-[#002366] mb-4">CONTACT US</h1>
            <p className="text-gray-500 mb-8">Ready to secure your premises? Our consultants are standing by in Penang.</p>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded border border-gray-100 flex items-center">
                <i className="fas fa-phone-alt text-[#002366] mr-4"></i>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-400 uppercase">Sales Inquiry</p>
                  <p className="font-bold">+60 4 646 0000</p>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded border border-gray-100 flex items-center">
                <i className="fab fa-whatsapp text-green-600 mr-4 text-xl"></i>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-400 uppercase">Direct WhatsApp</p>
                  <p className="font-bold">+60 12 345 6789</p>
                </div>
              </div>
            </div>
          </div></div>} />
          {/* Fallback for service detail (focused on maintenance) */}
          <Route path="/service-detail" element={<div className="py-24 bg-gray-50 text-center">
            <h1 className="text-4xl font-black text-[#002366]">MAINTENANCE SERVICES</h1>
            <p className="text-gray-500 mt-4">This section is focused on professional support contracts.</p>
          </div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
