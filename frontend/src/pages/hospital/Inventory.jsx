import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function Inventory() {
  const [hospitalId, setHospitalId] = useState(null);
  const [needsRegistration, setNeedsRegistration] = useState(false);
  const [stock, setStock] = useState([]);
  const [form, setForm] = useState({ bloodGroup: 'A+', units: '', expiryDate: '' });
  const [regForm, setRegForm] = useState({ hospitalName: '', licenseNumber: '', address: '', city: '', state: '' });
  const [saving, setSaving] = useState(false);

  const loadInventory = (id) => {
    API.get(`/blood/inventory/${id}`)
      .then((res) => setStock(res.data))
      .catch(() => toast.error('Could not load inventory'));
  };

  useEffect(() => {
    API.get('/hospital/profile')
      .then((res) => {
        setHospitalId(res.data.data.id);
        loadInventory(res.data.data.id);
      })
      .catch(() => setNeedsRegistration(true));
  }, []);

  const handleRegChange = (e) => setRegForm({ ...regForm, [e.target.name]: e.target.value });
  const handleRegister = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await API.post('/hospital/register', regForm);
      setHospitalId(res.data.data.id);
      setNeedsRegistration(false);
      toast.success('Hospital profile created!');
      loadInventory(res.data.data.id);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleAddStock = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const params = new URLSearchParams({
        hospitalId, bloodGroup: form.bloodGroup, units: form.units,
        ...(form.expiryDate ? { expiryDate: form.expiryDate } : {})
      });
      await API.post(`/blood/inventory/add?${params}`);
      toast.success('Stock updated');
      setForm({ bloodGroup: 'A+', units: '', expiryDate: '' });
      loadInventory(hospitalId);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add stock');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/hospital" className="text-red-600 font-bold">← Back</Link>
        <span className="text-xl font-bold text-gray-800">Blood Inventory</span>
      </nav>

      <div className="p-6 max-w-2xl mx-auto space-y-6">
        {needsRegistration ? (
          <form onSubmit={handleRegister} className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
            <p className="text-sm text-gray-500">Complete your hospital profile first.</p>
            <input name="hospitalName" required placeholder="Hospital Name" value={regForm.hospitalName} onChange={handleRegChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            <input name="licenseNumber" placeholder="License Number" value={regForm.licenseNumber} onChange={handleRegChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            <input name="city" required placeholder="City" value={regForm.city} onChange={handleRegChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            <input name="state" placeholder="State" value={regForm.state} onChange={handleRegChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            <textarea name="address" placeholder="Address" value={regForm.address} onChange={handleRegChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" rows="2" />
            <button type="submit" disabled={saving}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg disabled:opacity-50">
              {saving ? 'Saving...' : 'Create Hospital Profile'}
            </button>
          </form>
        ) : (
          <>
            <form onSubmit={handleAddStock} className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
              <h3 className="font-semibold text-gray-800">Add / Update Stock</h3>
              <div className="grid grid-cols-2 gap-3">
                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
                  className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                  {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
                <input type="number" name="units" min="1" required placeholder="Units" value={form.units} onChange={handleChange}
                  className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
              </div>
              <input type="date" name="expiryDate" value={form.expiryDate} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
              <button type="submit" disabled={saving}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg disabled:opacity-50">
                {saving ? 'Saving...' : 'Add Stock'}
              </button>
            </form>

            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <h3 className="font-semibold text-gray-800 mb-3">Current Stock</h3>
              {stock.length === 0 ? (
                <p className="text-sm text-gray-500">No stock recorded yet.</p>
              ) : (
                <ul className="divide-y">
                  {stock.map((s, i) => (
                    <li key={i} className="py-2 text-sm text-gray-700">{s}</li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
