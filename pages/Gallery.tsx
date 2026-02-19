
import React, { useState } from 'react';
import { PROJECTS } from '../constants';

const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const categories = ['All', 'Industrial', 'Residential', 'Commercial'];

  const filteredProjects = activeFilter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeFilter);

  return (
    <div className="bg-white pb-24">
      {/* Header */}
      <section className="bg-gray-50 py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl font-black text-[#002366] mb-4 tracking-tighter uppercase">Project Showcase</h1>
              <p className="text-gray-500 text-lg max-w-xl font-light">
                Engineering-grade deployments across Penang and Northern Malaysia.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-6 py-2 text-xs font-bold tracking-widest rounded-sm transition-all border ${
                    activeFilter === cat 
                    ? 'bg-[#002366] text-white border-[#002366]' 
                    : 'bg-white text-gray-500 border-gray-200 hover:border-[#002366]'
                  }`}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="masonry-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group relative overflow-hidden rounded-lg bg-gray-100">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002366]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-blue-300 text-[10px] font-bold tracking-widest uppercase mb-1">{project.category}</span>
                  <h3 className="text-white font-bold text-lg mb-1">{project.title}</h3>
                  <p className="text-blue-100/60 text-xs flex items-center">
                    <i className="fas fa-map-marker-alt mr-2"></i> {project.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <i className="fas fa-folder-open text-5xl mb-4 opacity-20"></i>
              <p>No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
