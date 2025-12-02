import React from 'react';

export default function SearchFilter({ searchQ, onSearchQ, roleFilter, onRoleFilter, roles = [] }) {
  return (
    <div className="flex flex-col md:flex-row items-center gap-3 justify-between">
      <input
        value={searchQ}
        onChange={e => onSearchQ(e.target.value)}
        placeholder="Search name or tech stack"
        className="p-2 border rounded w-full md:w-2/3"
      />
      <select value={roleFilter} onChange={e => onRoleFilter(e.target.value)} className="p-2 border rounded w-full md:w-1/3">
        {roles.map(r => <option key={r} value={r}>{r}</option>)}
      </select>
    </div>
  );
}
