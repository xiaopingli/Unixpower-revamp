
import React from 'react';
import { SOLUTIONS } from '../constants';

const Solutions: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#002366] py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-black mb-6 tracking-tighter uppercase">Solutions Hub</h1>
            <p className="text-blue-100 text-lg font-light leading-relaxed">
              We specialize in vertical-specific integration, ensuring that our security systems support your specific operational workflows, whether it's a 24/7 assembly line or a gated residential community.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {SOLUTIONS.map((s, idx) => (
              <div key={s.id} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center`}>
                <div className="flex-1">
                  <span className="text-[#002366] font-black text-xs tracking-[0.3em] uppercase mb-4 block">{s.category} Sector</span>
                  <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight">{s.title}</h2>
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {s.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                    <div className="flex items-start">
                      <div className="h-8 w-8 text-[#002366] mr-3 mt-1"><i className="fas fa-check-circle"></i></div>
                      <div>
                        <h4 className="font-bold text-gray-900">Custom Topology</h4>
                        <p className="text-sm text-gray-500">Infrastructure designed for your site layout.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-8 w-8 text-[#002366] mr-3 mt-1"><i className="fas fa-check-circle"></i></div>
                      <div>
                        <h4 className="font-bold text-gray-900">Brand Neutral</h4>
                        <p className="text-sm text-gray-500">We pick the best hardware for the specific task.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-8 w-8 text-[#002366] mr-3 mt-1"><i className="fas fa-check-circle"></i></div>
                      <div>
                        <h4 className="font-bold text-gray-900">Cloud & Local</h4>
                        <p className="text-sm text-gray-500">Hybrid storage options for data redundancy.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="h-8 w-8 text-[#002366] mr-3 mt-1"><i className="fas fa-check-circle"></i></div>
                      <div>
                        <h4 className="font-bold text-gray-900">Future Ready</h4>
                        <p className="text-sm text-gray-500">Scalable modular systems that grow with you.</p>
                      </div>
                    </div>
                  </div>

                  <button className="bg-[#002366] text-white px-8 py-4 font-bold rounded-sm shadow-xl hover:bg-[#001a4d] transition-all">
                    GET TECHNICAL SPECS
                  </button>
                </div>
                <div className="flex-1 w-full">
                  <div className="relative">
                    <img src={s.imageUrl} className="rounded-xl shadow-3xl w-full h-[500px] object-cover" alt={s.title} />
                    <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-2xl rounded-lg hidden md:block border border-gray-100">
                      <div className="text-[#002366] font-black text-2xl">99.9%</div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Uptime Certified</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
