'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import projects from '@/components/Home/projects.json';

const cityFromLocation = (loc = '') => {
  const parts = String(loc).split(',');
  return parts[parts.length - 1]?.trim() || '';
};

const getImages = (p) =>
  Array.isArray(p.images) ? p.images :
  Array.isArray(p.gallery) ? p.gallery :
  (p.image ? [p.image] : []);

export default function CityResultsPage() {
  const { city } = useParams();
  const cityParam = decodeURIComponent(String(city || '')).toLowerCase();

  const filtered = projects.filter(
    (p) => cityFromLocation(p.location).toLowerCase() === cityParam
  );

  return (
    <main className="min-h-screen bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-2">
          Projects in <span className="text-blue-600">{decodeURIComponent(String(city || ''))}</span>
        </h1>
        <p className="text-sm text-gray-600 mb-8">
          {filtered.length} result{filtered.length === 1 ? '' : 's'}
        </p>

        {filtered.length === 0 ? (
          <p className="text-gray-600 text-sm">No projects found in {decodeURIComponent(String(city || ''))}.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => {
              const idVal = p._id || p.id;
              const title = p.name || p.title || 'Project';
              const cover = getImages(p)[0] || 'https://via.placeholder.com/400x300?text=Fallback+Image';
              const price = p.price || 'Price on request';

              return (
                <Link
                  key={idVal}
                  href={`/projects/${idVal}`}
                  className="bg-white border border-gray-200 rounded-md overflow-hidden shadow-sm hover:shadow-md hover:border-blue-600 transition-all duration-300 group"
                >
                  <img
                    src={cover}
                    alt={title}
                    className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/400x300?text=Fallback+Image';
                    }}
                  />
                  <div className="p-4 text-left">
                    <h3 className="text-base font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                      {title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">{p.location || p.city}</p>
                    <p className="text-sm mt-1 text-blue-600 font-medium">{price}</p>
                    <span className="inline-block mt-3 text-sm text-blue-600 group-hover:text-blue-700 font-medium">
                      View Details
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}