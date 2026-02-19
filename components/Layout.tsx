
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Solutions', path: '/solutions' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center">
                <span className="text-2xl font-extrabold tracking-tighter text-[#002366]">UNIXPOWER</span>
                <span className="ml-2 text-xs font-semibold text-gray-500 border-l-2 border-gray-300 pl-2 hidden md:block">
                  SYSTEMS INTEGRATION<br/>ENGINEERING AUTHORITY
                </span>
              </Link>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`${
                    location.pathname === link.path ? 'text-[#002366] font-bold border-b-2 border-[#002366]' : 'text-gray-600 hover:text-[#002366]'
                  } px-1 py-2 text-sm font-medium transition-colors`}
                >
                  {link.name.toUpperCase()}
                </Link>
              ))}
              <Link to="/contact" className="bg-[#002366] text-white px-6 py-2 rounded-sm font-bold hover:bg-[#001a4d] transition-all shadow-lg transform hover:-translate-y-0.5">
                GET QUOTE
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-[#002366] p-2 focus:outline-none"
              >
                <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-[#002366] hover:bg-gray-50"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#001a4d] text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-xl font-bold mb-6 tracking-tighter">UNIXPOWER</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Penang's premier security solutions provider. From industrial surveillance to smart access control, we deliver engineering-grade protection for the regional leaders.
              </p>
              <div className="mt-6 flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white"><i className="fab fa-linkedin text-xl"></i></a>
                <a href="#" className="text-gray-300 hover:text-white"><i className="fab fa-facebook text-xl"></i></a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 border-b border-white/20 pb-2">SOLUTIONS</h4>
              <ul className="space-y-4 text-sm text-gray-300">
                <li><Link to="/solutions" className="hover:text-white transition-colors">Surveillance Systems</Link></li>
                <li><Link to="/solutions" className="hover:text-white transition-colors">Access Control & Biometrics</Link></li>
                <li><Link to="/solutions" className="hover:text-white transition-colors">Intrusion Detection</Link></li>
                <li><Link to="/solutions" className="hover:text-white transition-colors">Vehicle Barriers & Gates</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 border-b border-white/20 pb-2">COMPANY</h4>
              <ul className="space-y-4 text-sm text-gray-300">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">Projects Gallery</Link></li>
                <li><Link to="/service-detail" className="hover:text-white transition-colors">Maintenance Services</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 border-b border-white/20 pb-2">HEADQUARTERS</h4>
              <p className="text-sm text-gray-300 mb-2">
                Lot 123, Bayan Lepas Industrial Phase 2,<br/>
                11900 Bayan Lepas, Penang, Malaysia
              </p>
              <p className="text-sm text-gray-300 mb-2">
                <i className="fas fa-phone mr-2"></i> +60 4 646 0000
              </p>
              <p className="text-sm text-gray-300">
                <i className="fas fa-envelope mr-2"></i> info@unixpower.com.my
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Unixpower Security (M) Sdn Bhd. All rights reserved. Professional Grade Security Integration.
          </div>
        </div>
      </footer>

      {/* Floating Action Button - WhatsApp */}
      <a
        href="https://wa.me/60123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 flex items-center justify-center group"
        title="Chat with an Expert"
      >
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-bold px-0 group-hover:px-2">WhatsApp Inquiry</span>
        <i className="fab fa-whatsapp text-3xl"></i>
      </a>
    </div>
  );
};

export default Layout;
