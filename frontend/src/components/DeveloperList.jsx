import React from 'react';

function TechPill({ t }) {
  return <span className="text-xs bg-gray-100 px-2 py-1 rounded-full mr-2">{t}</span>;
}

export default function DeveloperList({ developers = [], loading }) {
  if (loading) return <div className="p-6 text-center">Loading developers...</div>;
  if (!developers.length) return <div className="p-6 text-center text-gray-600">No developers found.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {developers.map(dev => (
        <div key={dev.id} className="bg-white p-4 rounded shadow">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg">{dev.name}</h3>
            <span className="text-sm px-2 py-1 rounded bg-blue-50 text-blue-700">{dev.role}</span>
          </div>
          <div className="mt-2">
            {dev.techStack.map((t, i) => <TechPill key={i} t={t} />)}
          </div>
          <div className="mt-3 text-sm text-gray-600">
            {dev.experience} {dev.experience === 1 ? 'year' : 'years'}
            <span className="ml-3 text-xs text-gray-400">Added {new Date(dev.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
