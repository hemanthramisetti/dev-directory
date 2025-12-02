import React from 'react';
import { VALIDATORS } from '../utils/validators';

const roles = ['Frontend', 'Backend', 'Full-Stack'];

export default function DeveloperForm({ onAdd }) {
  const [name, setName] = React.useState('');
  const [role, setRole] = React.useState('Frontend');
  const [techStack, setTechStack] = React.useState('');
  const [experience, setExperience] = React.useState('');
  const [errors, setErrors] = React.useState({});

  function validate() {
    const e = {};
    if (!name.trim()) e.name = VALIDATORS.name.required;
    else if (name.length > 100) e.name = VALIDATORS.name.max;
    if (!roles.includes(role)) e.role = VALIDATORS.role.invalid;
    if (!techStack.trim()) e.techStack = VALIDATORS.techStack.required;
    if (experience === '' || experience === null) e.experience = VALIDATORS.experience.required;
    else {
      const val = Number(experience);
      if (Number.isNaN(val) || val < 0) e.experience = VALIDATORS.experience.invalid;
      else if (val > 50) e.experience = VALIDATORS.experience.max;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const payload = { name: name.trim(), role, techStack, experience: Number(experience) };
    const res = await onAdd(payload);
    if (res && res.ok) {
      setName(''); setRole('Frontend'); setTechStack(''); setExperience(''); setErrors({});
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow rounded p-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium">Name</label>
          <input
  value={name}
  onChange={e => setName(e.target.value)}
  className="mt-1 p-2 border rounded w-full"
  placeholder=""
  autoComplete="off"
/>

          {errors.name && <div className="text-red-600 text-sm mt-1">{errors.name}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Role</label>
          <select value={role} onChange={e => setRole(e.target.value)} className="mt-1 p-2 border rounded w-full">
            {roles.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          {errors.role && <div className="text-red-600 text-sm mt-1">{errors.role}</div>}
        </div>

        <div>
          <label className="block text-sm font-medium">Experience (years)</label>
          <input value={experience} onChange={e => setExperience(e.target.value)} className="mt-1 p-2 border rounded w-full" placeholder="2" />
          {errors.experience && <div className="text-red-600 text-sm mt-1">{errors.experience}</div>}
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-medium">Tech Stack (comma separated)</label>
          <input value={techStack} onChange={e => setTechStack(e.target.value)} className="mt-1 p-2 border rounded w-full" placeholder="React, Node.js, MongoDB" />
          {errors.techStack && <div className="text-red-600 text-sm mt-1">{errors.techStack}</div>}
        </div>

        <div className="md:col-span-4 flex justify-end gap-2">
          <button type="button" onClick={() => { setName(''); setRole('Frontend'); setTechStack(''); setExperience(''); setErrors({}); }} className="px-4 py-2 border rounded">Reset</button>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add Developer</button>
        </div>
      </div>
    </form>
  );
}
