import React from 'react';
import DeveloperForm from './components/DeveloperForm';
import DeveloperList from './components/DeveloperList';
import SearchFilter from './components/SearchFilter';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getDevelopers, createDeveloper } from './api/apiClient';

export default function App() {
  const [developers, setDevelopers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [searchQ, setSearchQ] = React.useState('');
  const [roleFilter, setRoleFilter] = React.useState('All');

  React.useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getDevelopers();
        setDevelopers(data);
      } catch (err) {
        toast.error('Failed to fetch developers');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleAdd = async (payload) => {
    try {
      const res = await createDeveloper(payload);
      toast.success('Developer added successfully.');
      setDevelopers(prev => [res.developer, ...prev]);
      return { ok: true };
    } catch (err) {
      const msg = err?.error || 'Failed to add developer';
      toast.error(msg);
      return { ok: false, msg };
    }
  };

  const filtered = developers.filter(dev => {
    if (roleFilter !== 'All' && dev.role !== roleFilter) return false;
    const q = searchQ.trim().toLowerCase();
    if (!q) return true;
    const inName = dev.name.toLowerCase().includes(q);
    const inTech = dev.techStack.join(', ').toLowerCase().includes(q);
    return inName || inTech;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Developer Directory</h1>
        <DeveloperForm onAdd={handleAdd} />
        <div className="my-6">
          <SearchFilter
            searchQ={searchQ}
            onSearchQ={setSearchQ}
            roleFilter={roleFilter}
            onRoleFilter={setRoleFilter}
            roles={['All', 'Frontend', 'Backend', 'Full-Stack']}
          />
        </div>
        <DeveloperList developers={filtered} loading={loading} />
      </div>
      <ToastContainer position="top-right" />
    </div>
  );
}


