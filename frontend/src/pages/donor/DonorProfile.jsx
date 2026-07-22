import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function DonorProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    bloodGroup: 'A+', dateOfBirth: '', gender: 'MALE',
    address: '', city: '', state: '', medicalNotes: ''
  });

  useEffect(() => {
    API.get('/donor/profile')
      .then((res) => setProfile(res.data.data))
      .catch(() => setProfile(null))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await API.post('/donor/register', form);
      setProfile(res.data.data);
      toast.success('Donor profile created!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create profile');
    } finally {
      setSaving(false);
    }
  };

  const toggleAvailability = async () => {
    try {
      const res = await API.put(`/donor/availability?available=${!profile.isAvailable}`);
      setProfile(res.data.data);
      toast.success('Availability updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update availability');
    }
  };

  if (loading) return <div className="p-6 text-center text-gray-500">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/donor" className="text-red-600 font-bold">← Back</Link>
        <span className="text-xl font-bold text-gray-800">My Profile</span>
      </nav>

      <div className="p-6 max-w-2xl mx-auto">
        {profile ? (
          <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-red-600">{profile.bloodGroup}</h2>
                <p className="text-gray-500 text-sm">{profile.city}{profile.state ? `, ${profile.state}` : ''}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                profile.isAvailable ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
              }`}>
                {profile.isAvailable ? 'Available to donate' : 'Not available'}
              </span>
            </div>
            <dl className="grid grid-cols-2 gap-3 text-sm mb-6">
              <div><dt className="text-gray-500">Gender</dt><dd className="font-medium">{profile.gender}</dd></div>
              <div><dt className="text-gray-500">Date of Birth</dt><dd className="font-medium">{profile.dateOfBirth}</dd></div>
              <div className="col-span-2"><dt className="text-gray-500">Address</dt><dd className="font-medium">{profile.address || '—'}</dd></div>
            </dl>
            <button onClick={toggleAvailability}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition">
              Mark as {profile.isAvailable ? 'Unavailable' : 'Available'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
            <p className="text-sm text-gray-500 mb-2">Complete your donor profile to get started.</p>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
              <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
              <input type="date" name="dateOfBirth" required value={form.dateOfBirth} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
              <select name="gender" value={form.gender} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input type="text" name="city" required value={form.city} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
              <input type="text" name="state" value={form.state} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <textarea name="address" value={form.address} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" rows="2" />
            </div>
            <button type="submit" disabled={saving}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50">
              {saving ? 'Saving...' : 'Create Profile'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
