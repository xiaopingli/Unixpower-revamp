
import React from 'react';
import { Link } from 'react-router-dom';
import { BRANDS, SOLUTIONS } from '../constants';
import MaintenanceCalculator from '../components/MaintenanceCalculator';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1557597774-9d2739f85a94?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Security Infrastructure"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl text-white">
            <span className="inline-block px-4 py-1 bg-[#002366] text-xs font-bold tracking-[0.2em] mb-6 border border-white/20 uppercase">
              Established 1998 • Penang HQ
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tighter">
              TOTAL SECURITY <br/>
              <span className="text-gray-300">INTEGRATION.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 font-light leading-relaxed">
              Unixpower engineers industrial-grade protection for Malaysia's manufacturing giants and high-stakes infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/solutions" className="px-8 py-4 bg-[#002366] text-white font-bold rounded-sm shadow-xl hover:bg-white hover:text-[#002366] transition-all text-center">
                EXPLORE SOLUTIONS
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-sm border border-white/20 hover:bg-white/20 transition-all text-center">
                WHY UNIXPOWER?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brands Marquee */}
      <section className="bg-gray-100 py-10 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {BRANDS.map((brand) => (
              <img 
                key={brand.name} 
                src={brand.logo} 
                alt={brand.name} 
                className="h-8 md:h-12 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
                title={brand.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Hub Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-[#002366] tracking-tighter mb-4">ENGINEERING THE DEFENSE</h2>
              <p className="text-gray-600 text-lg">We move beyond equipment supply to deliver mission-critical ecosystem integration for three core sectors.</p>
            </div>
            <Link to="/solutions" className="mt-6 md:mt-0 text-[#002366] font-bold flex items-center hover:underline">
              VIEW ALL VERTICALS <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SOLUTIONS.map((solution) => (
              <div key={solution.id} className="group relative overflow-hidden bg-white rounded-lg border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={solution.imageUrl} 
                    alt={solution.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <div className="mb-4 text-[#002366] opacity-30 group-hover:opacity-100 transition-opacity">
                    <i className={`fas ${solution.icon} text-4xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#002366] transition-colors">{solution.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{solution.description}</p>
                  <span className="text-xs font-black tracking-widest text-gray-400 group-hover:text-[#002366] uppercase transition-colors">
                    Sector: {solution.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentiator & Calculator Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-black text-[#002366] tracking-tighter mb-8 leading-tight">
                MORE THAN A VENDOR.<br/>
                <span className="text-gray-400">YOUR LONG-TERM PARTNER.</span>
              </h2>
              
              <div className="space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-10 w-10 rounded bg-[#002366] flex items-center justify-center text-white">
                      <i className="fas fa-tools"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Preventive Maintenance</h4>
                    <p className="text-gray-600 text-sm">Scheduled health checks ensuring 99.9% uptime for your security assets.</p>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-10 w-10 rounded bg-[#002366] flex items-center justify-center text-white">
                      <i className="fas fa-headset"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">24/7 Rapid Response</h4>
                    <p className="text-gray-600 text-sm">Penang-based technical team ready to deploy within hours for critical failures.</p>
                  </div>
                </div>

                <div className="flex">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-10 w-10 rounded bg-[#002366] flex items-center justify-center text-white">
                      <i className="fas fa-certificate"></i>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">Qualified Engineers</h4>
                    <p className="text-gray-600 text-sm">Certified professionals specializing in large-scale system integration.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <blockquote className="border-l-4 border-[#002366] pl-6 py-2 italic text-gray-600">
                  "Unixpower didn't just install cameras; they architected a fail-safe environment for our semiconductor assembly line."
                  <footer className="mt-2 font-bold text-gray-900 not-italic">— Facility Director, Bayan Lepas Tech Hub</footer>
                </blockquote>
              </div>
            </div>

            <div className="relative">
              <MaintenanceCalculator />
              <div className="absolute -z-10 -top-8 -right-8 w-64 h-64 bg-[#002366]/5 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 bg-[#002366]/5 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 navy-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">READY TO SECURE YOUR ASSETS?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto opacity-80">
            Consult with an engineering expert today for a comprehensive site assessment in Penang or across Northern Malaysia.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="px-10 py-4 bg-white text-[#002366] font-extrabold rounded-sm shadow-2xl hover:bg-gray-100 transition-all">
              BOOK CONSULTATION
            </Link>
            <a href="tel:+6046460000" className="px-10 py-4 bg-transparent text-white border-2 border-white/20 font-extrabold rounded-sm hover:bg-white/10 transition-all flex items-center justify-center">
              <i className="fas fa-phone mr-3"></i> CALL HEADQUARTERS
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
