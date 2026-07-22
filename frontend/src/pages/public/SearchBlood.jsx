import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function SearchBlood() {
  const [mode, setMode] = useState('hospitals');
  const [bloodGroup, setBloodGroup] = useState('A+');
  const [city, setCity] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    try {
      if (mode === 'hospitals') {
        const res = await API.get(`/blood/search?bloodGroup=${encodeURIComponent(bloodGroup)}`);
        setResults(res.data);
      } else {
        const params = new URLSearchParams({ bloodGroup, ...(city ? { city } : {}) });
        const res = await API.get(`/donor/search?${params}`);
        setResults(res.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/" className="text-red-600 font-bold text-xl">❤️ LifeLink</Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-700 font-medium">Search Blood</span>
      </nav>

      <div className="p-6 max-w-2xl mx-auto">
        <div className="flex gap-2 mb-4">
          <button onClick={() => { setMode('hospitals'); setResults(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${mode === 'hospitals' ? 'bg-red-600 text-white' : 'bg-white border text-gray-600'}`}>
            Hospitals with Stock
          </button>
          <button onClick={() => { setMode('donors'); setResults(null); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${mode === 'donors' ? 'bg-red-600 text-white' : 'bg-white border text-gray-600'}`}>
            Available Donors
          </button>
        </div>

        <form onSubmit={search} className="bg-white rounded-xl p-6 shadow-sm border space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
            <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
              {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>
          {mode === 'donors' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City (optional)</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            </div>
          )}
          <button type="submit" disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {results && (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            {results.length === 0 ? (
              <p className="text-center text-gray-500 text-sm">No results found.</p>
            ) : mode === 'hospitals' ? (
              <ul className="divide-y">
                {results.map((r, i) => <li key={i} className="py-2 text-sm text-gray-700">{r}</li>)}
              </ul>
            ) : (
              <ul className="divide-y">
                {results.map((d) => (
                  <li key={d.id} className="py-3 flex justify-between items-center text-sm">
                    <div>
                      <p className="font-medium text-gray-800">{d.bloodGroup} — {d.city}{d.state ? `, ${d.state}` : ''}</p>
                    </div>
                    <span className="text-xs text-green-600 font-medium">Available</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
