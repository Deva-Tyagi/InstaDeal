'use client';
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, Home, Building2, Star, ArrowRight, Grid3X3, List, Eye, Heart, Share2, IndianRupee, Calendar } from 'lucide-react';
import projectsData from './projects.json';

// Optional helper if you later need the city value from location
const cityFromLocation = (loc = '') => {
  const parts = String(loc).split(',');
  return parts[parts.length - 1]?.trim() || '';
};

const Projects = () => {
  // Load from local JSON (no axios)
  const [projects] = useState(projectsData);
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [likedProjects, setLikedProjects] = useState(new Set());

  // Filter metadata
  const filters = useMemo(() => ([
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'residential', label: 'Residential', count: projects.filter(p => (p.projectType || p.type || '').toLowerCase() === 'residential').length },
    { id: 'commercial', label: 'Commercial', count: projects.filter(p => (p.projectType || p.type || '').toLowerCase() === 'commercial').length },
    { id: 'new-launch', label: 'New Launch', count: projects.filter(p => (p.projectStatus || p.status || '').toLowerCase() === 'new-launch').length },
  ]), [projects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    if (activeFilter === 'residential') return projects.filter(p => (p.projectType || p.type || '').toLowerCase() === 'residential');
    if (activeFilter === 'commercial') return projects.filter(p => (p.projectType || p.type || '').toLowerCase() === 'commercial');
    if (activeFilter === 'new-launch') return projects.filter(p => (p.projectStatus || p.status || '').toLowerCase() === 'new-launch');
    return projects;
  }, [projects, activeFilter]);

  const displayedProjects = useMemo(() => filteredProjects.slice(0, 9), [filteredProjects]);

  const toggleLike = (id) => {
    setLikedProjects(prev => new Set(prev.has(id) ? [...prev].filter(x => x !== id) : [...prev, id]));
  };

  const getStatusBadge = (status) => {
    const statusLower = (status || '').toLowerCase();
    const badges = {
      'ready-to-move': { text: 'Ready to Move', color: 'bg-blue-100 text-blue-600 border-blue-200' },
      'under-construction': { text: 'Under Construction', color: 'bg-blue-100 text-blue-600 border-blue-200' },
      'new-launch': { text: 'New Launch', color: 'bg-blue-100 text-blue-600 border-blue-200' }
    };
    const { text, color } = badges[statusLower] || badges['ready-to-move'];
    return <span className={`px-2 py-1 rounded-full text-xs font-medium border ${color}`}>{text}</span>;
  };

  const ProjectCard = ({ project }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300">
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <img
          src={project.gallery?.[0] || project.image || 'https://via.placeholder.com/400x250?text=Fallback+Image'}
          alt={project.name || project.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/400x250?text=Fallback+Image';
          }}
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <Link
            href={`/projects/${project._id || project.id}`}
            className="bg-white/90 text-blue-600 p-2 rounded-full hover:bg-blue-100"
            aria-label={`View details for ${project.name || project.title}`}
          >
            <Eye className="w-4 h-4" />
          </Link>
          <button
            onClick={() => toggleLike(project._id || project.id)}
            className={`p-2 rounded-full ${likedProjects.has(project._id || project.id) ? 'bg-blue-600 text-white' : 'bg-white/90 text-blue-600 hover:bg-blue-100'}`}
            aria-label={likedProjects.has(project._id || project.id) ? `Unlike ${project.name || project.title}` : `Like ${project.name || project.title}`}
          >
            <Heart className="w-4 h-4" />
          </button>
          <button
            className="bg-white/90 text-blue-600 p-2 rounded-full hover:bg-blue-100"
            aria-label={`Share ${project.name || project.title}`}
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute top-2 left-2">{getStatusBadge(project.projectStatus || project.status)}</div>
        {project.featured && (
          <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
            <Star className="w-3 h-3 fill-current" /><span>Featured</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">{project.name || project.title}</h3>
          {project.rating && (
            <div className="flex items-center space-x-1 text-blue-600">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">{project.rating}</span>
            </div>
          )}
        </div>

        <div className="flex items-center space-x-2 text-gray-600 mb-3">
          <MapPin className="w-4 h-4 text-blue-600" />
          <span className="text-sm line-clamp-1">{project.city || project.location}</span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="flex items-center space-x-2">
            <Home className="w-4 h-4 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Configuration</p>
              <p className="text-sm font-medium text-gray-800">{project.configurations || project.configuration || 'Not specified'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Area</p>
              <p className="text-sm font-medium text-gray-800">{project.sizes || project.area || 'Not specified'}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <IndianRupee className="w-4 h-4 text-blue-600" />
            <span className="text-base font-semibold text-gray-800">{project.priceFrom || project.price || 'Price on request'}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span className="text-sm">{project.possessionDate || project.possession || 'Not specified'}</span>
          </div>
        </div>

        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-1">Key Amenities</p>
          <div className="flex flex-wrap gap-1">
            {Array.isArray(project.amenities) && project.amenities.length > 0 ? (
              <>
                {project.amenities.slice(0, 3).map((amenity, i) => (
                  <span key={i} className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs">{amenity}</span>
                ))}
                {project.amenities.length > 3 && <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">+{project.amenities.length - 3} more</span>}
              </>
            ) : (
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">Amenities not specified</span>
            )}
          </div>
        </div>

        <div className="flex space-x-2">
          <Link
            href={`/projects/${project._id || project.id}`}
            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md font-medium hover:bg-blue-700 transition-all duration-300 flex items-center justify-center space-x-2"
            aria-label={`View details for ${project.name || project.title}`}
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button className="bg-gray-100 text-blue-600 py-2 px-4 rounded-md font-medium hover:bg-blue-50 transition-all duration-300" aria-label="Contact us for more information">
            Enquire
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-16 bg-white text-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-4">
            Explore Our Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our handpicked selection of residential and commercial properties tailored to your needs.
          </p>
        </div>

        {/* Controls */}
        <div className="mb-12 flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${activeFilter === filter.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-800 hover:bg-blue-50 hover:text-blue-600'}`}
                aria-label={`Filter by ${filter.label}`}
              >
                {filter.label}
                <span className={`ml-2 px-2 py-1 rounded-full text-xs ${activeFilter === filter.id ? 'bg-blue-800' : 'bg-gray-200'}`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-gray-600 text-sm">View:</span>
            <div className="flex bg-gray-100 rounded-md p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-all duration-300 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50'}`}
                aria-label="Switch to grid view"
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-all duration-300 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-blue-50'}`}
                aria-label="Switch to list view"
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 max-w-3xl mx-auto'}`}>
          {displayedProjects.map(project => <ProjectCard key={project._id || project.id} project={project} />)}
        </div>

        {/* Show all link */}
        {filteredProjects.length > 9 && (
          <div className="flex justify-center mt-12">
            <Link
              href="/projects"
              className="px-6 py-3 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-all duration-300"
              aria-label="View all projects"
            >
              View All Projects
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;