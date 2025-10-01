'use client';
import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import projectsData from '@/components/Home/projects.json';

const PROJECTS_PER_PAGE = 10;

const PROPERTY_TYPES = [
  { value: '', label: 'All Property' },
  { value: 'RESIDENTIAL', label: 'Residential' },
  { value: 'COMMERCIAL', label: 'Commercial' },
];

const CONFIGURATIONS = ['1BHK','2BHK','3BHK','4BHK','PENTHOUSE','STUDIO','OFFICE','SHOP','PLOT'];

// Safe getters to normalize fields from mixed JSONs
const getType = (p) => String(p.projectType || p.type || '').toUpperCase();
const getConfigs = (p) => String(p.configurations || p.configuration || '').toUpperCase();
const getCity = (p) => {
  // Prefer explicit city; else derive from trailing token of location
  if (p.city) return String(p.city);
  const loc = String(p.location || '');
  const parts = loc.split(',');
  return parts[parts.length - 1]?.trim() || '';
};
const getImages = (p) => Array.isArray(p.images) ? p.images : Array.isArray(p.gallery) ? p.gallery : (p.image ? [p.image] : []);

export default function ProjectsPage() {
  // Load from local JSON once
  const [projects] = useState(projectsData);
  const [page, setPage] = useState(1);

  // Filters
  const [type, setType] = useState('');
  const [configuration, setConfiguration] = useState('');
  const [location, setLocation] = useState('');

  // All unique locations
  const allLocations = useMemo(() => {
    const locs = new Set(projects.map(getCity).filter(Boolean));
    return Array.from(locs).sort();
  }, [projects]);

  // Sidebar images (first 8)
  const images = useMemo(() => {
    const imgs = projects.flatMap(getImages);
    return imgs.slice(0, 8);
  }, [projects]);

  // Filtering
  const filtered = useMemo(() => {
    const typeQ = String(type || '').toUpperCase();
    const configQ = String(configuration || '').toUpperCase();
    const locQ = String(location || '').toUpperCase();

    return projects.filter((p) => {
      const typeOk = !typeQ || getType(p) === typeQ;
      const configOk = !configQ || getConfigs(p).includes(configQ);
      const locationOk = !locQ || getCity(p).toUpperCase() === locQ;
      return typeOk && configOk && locationOk;
    });
  }, [projects, type, configuration, location]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PROJECTS_PER_PAGE));
  const start = (page - 1) * PROJECTS_PER_PAGE;
  const paginatedProjects = filtered.slice(start, start + PROJECTS_PER_PAGE);

  // Reset to page 1 when filters change
  useEffect(() => {
    setPage(1);
  }, [type, configuration, location]);

  const resetFilters = () => {
    setType('');
    setConfiguration('');
    setLocation('');
    setPage(1);
  };

  return (
    <div className="max-w-full mx-auto py-8 px-20 bg-gray-50 text-gray-900">
      <div className="text-lg text-gray-500 mb-2">Home / All Property</div>
      <h1 className="text-3xl font-bold text-center mb-6">Property For Sale</h1>

      {/* Filter Bar */}
      <div className="flex gap-4 max-w-3xl mx-auto mb-8">
        {/* Property Type */}
        <select
          className="border border-gray-300 rounded px-4 py-2 flex-1 bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          {PROPERTY_TYPES.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-white text-gray-700">
              {opt.label}
            </option>
          ))}
        </select>

        {/* Configurations */}
        <select
          className="border border-gray-300 rounded px-4 py-2 flex-1 bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500"
          value={configuration}
          onChange={(e) => setConfiguration(e.target.value)}
        >
          <option value="" className="bg-white text-gray-700">All Configurations</option>
          {CONFIGURATIONS.map((cfg) => (
            <option key={cfg} value={cfg} className="bg-white text-gray-700">
              {cfg}
            </option>
          ))}
        </select>

        {/* Location */}
        <select
          className="border border-gray-300 rounded px-4 py-2 flex-1 bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:border-blue-500"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="" className="bg-white text-gray-700">All Localities</option>
          {allLocations.map((loc) => (
            <option key={loc} value={loc} className="bg-white text-gray-700">
              {loc}
            </option>
          ))}
        </select>

        <button
          className="px-6 py-2 bg-blue-500 text-white rounded font-medium hover:bg-blue-600 transition-all duration-300"
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>

      {/* Layout: Projects Left, Images Right */}
      <div className="flex gap-8">
        {/* Projects list */}
        <div className="flex-1 flex flex-col gap-6">
          {paginatedProjects.map((project) => {
            const img = getImages(project)[0] || 'https://via.placeholder.com/400x300?text=Fallback+Image';
            const idVal = project._id || project.id;
            return (
              <div
                key={idVal}
                className="bg-white rounded-xl shadow p-6 flex gap-6 items-start border border-gray-200 hover:border-blue-500 transition-all duration-300"
              >
                <Image
                  src={img}
                  alt={project.name || project.title}
                  width={192} // Matches w-48 (48 * 4 = 192px at default scaling)
                  height={128} // Matches h-32 (32 * 4 = 128px at default scaling)
                  className="object-cover rounded-lg border border-gray-200"
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Fallback+Image';
                  }}
                />
                <div className="flex-1">
                  <div className="flex flex-col gap-1 mb-2">
                    <span className="text-lg font-bold text-gray-900">{project.name || project.title}</span>
                    <span className="text-gray-500">BY {project.developer || '—'}</span>
                  </div>

                  <div className="flex flex-wrap gap-x-8 gap-y-1 text-[15px] text-gray-600 mb-1">
                    <span>🏠 Built-up Area <b className="text-gray-900">{project.area || project.sizes || 'N/A'}</b></span>
                    <span>📅 Possession Date <b className="text-gray-900">{project.possessionDate || project.possession || 'N/A'}</b></span>
                    <span>🛠️ Construction Status <b className="text-gray-900">{project.projectStatus || project.status || 'N/A'}</b></span>
                  </div>

                  <div className="flex flex-wrap gap-x-8 mb-1 text-gray-600 text-[15px]">
                    <span>🧑‍🤝‍🧑 Unit Available <b className="text-gray-900">{project.totalUnits || project.total || 'N/A'}</b></span>
                    <span>📍 Location <b className="text-gray-900">{getCity(project) || 'N/A'}</b></span>
                  </div>

                  <Link
                    href={`/projects/${idVal}`}
                    className="bg-blue-500 mt-2 inline-block text-center text-white font-bold px-6 py-2 rounded-md hover:bg-blue-600 transition-all duration-300"
                  >
                    CONTACT DETAILS
                  </Link>
                </div>
              </div>
            );
          })}

          {paginatedProjects.length === 0 && (
            <div className="text-gray-500 text-center py-12">No projects found.</div>
          )}

          {/* Pagination */}
          <div className="flex gap-2 mt-8 justify-center">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                className={`px-4 py-2 rounded ${
                  page === i + 1
                    ? 'bg-blue-500 text-white'
                    : 'bg-white border border-gray-200 hover:border-blue-500 text-gray-700'
                } transition-all duration-300`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Right images sidebar */}
        <div className="hidden md:block" style={{ width: '320px' }}>
          <div className="sticky top-24">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-4 flex flex-col gap-4">
              {images.map((img, idx) => (
                <Image
                  key={idx}
                  src={img || 'https://via.placeholder.com/400x300?text=Fallback+Image'}
                  width={288} // Matches w-full (320px - 2*16px padding = 288px)
                  height={idx === 0 ? 240 : 128} // Matches h-60 (240px) for first, h-32 (128px) for others
                  className={`rounded-xl object-cover border border-gray-200 hover:border-blue-500 transition-all duration-300`}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Fallback+Image';
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          background-image: url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20fill%3D%22%23A1A1AA%22%20d%3D%22M5%206l5%205%205-5%202%201-7%207-7-7%202-1z%22%2F%3E%3C%2Fsvg%3E");
          background-repeat: no-repeat;
          background-position: right 0.7rem top 50%;
          background-size: 1.2em;
        }
      `}</style>
    </div>
  );
}