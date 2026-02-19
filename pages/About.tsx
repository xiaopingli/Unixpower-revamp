
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gray-50 py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-black text-[#002366] mb-4 tracking-tighter uppercase">Engineering Authority</h1>
          <p className="text-gray-500 text-lg max-w-3xl mx-auto font-light">
            From a hardware supplier to a full-spectrum security solutions architect. Our 25-year journey in the heart of Malaysia's industrial capital.
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-black tracking-widest text-[#002366] uppercase mb-4 block">Our Evolution</span>
              <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-tight">Transitioning from 'Supplier' to 'Solutions Partner'.</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Unixpower was founded with a singular mission: to provide the highest quality security hardware to Northern Malaysia's growing industrial sector. However, as technologies evolved, so did we.
                </p>
                <p>
                  Today, we don't just sell cameras. We design comprehensive ecosystems where AI surveillance, biometric access, and structural barriers work in harmony under a unified software management platform.
                </p>
                <p>
                  Our commitment to engineering excellence has made us the trusted partner for multinationals in the Bayan Lepas Free Industrial Zone and the massive industrial parks of Batu Kawan.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6 text-center">
                <div className="border-r border-gray-100 p-2">
                  <div className="text-3xl font-black text-[#002366]">25+</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Years Exp.</div>
                </div>
                <div className="border-r border-gray-100 p-2">
                  <div className="text-3xl font-black text-[#002366]">1,200+</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Projects</div>
                </div>
                <div className="p-2">
                  <div className="text-3xl font-black text-[#002366]">50+</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Team Size</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-lg shadow-2xl relative z-10"
                alt="Our Team"
              />
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gray-200 -z-10 rounded"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#002366] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">CORE PRINCIPLES</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
              <i className="fas fa-shield-alt text-4xl mb-6 text-blue-300"></i>
              <h3 className="text-xl font-bold mb-4">Uncompromising Integrity</h3>
              <p className="text-blue-100/70 text-sm leading-relaxed">We recommend solutions based on your security needs, never on sales targets. Trust is our primary asset.</p>
            </div>
            <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
              <i className="fas fa-microchip text-4xl mb-6 text-blue-300"></i>
              <h3 className="text-xl font-bold mb-4">Technological Agility</h3>
              <p className="text-blue-100/70 text-sm leading-relaxed">The security landscape changes daily. We continuously vet and integrate the latest AI-driven innovations.</p>
            </div>
            <div className="p-8 border border-white/10 bg-white/5 rounded-lg">
              <i className="fas fa-users text-4xl mb-6 text-blue-300"></i>
              <h3 className="text-xl font-bold mb-4">Client Stewardship</h3>
              <p className="text-blue-100/70 text-sm leading-relaxed">Our relationship begins at hand-over. We provide the ongoing maintenance and support that true security requires.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
