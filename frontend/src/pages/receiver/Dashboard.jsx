import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../store/authSlice';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const statusColor = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  APPROVED: 'bg-blue-100 text-blue-700',
  FULFILLED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
};

export default function ReceiverDashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [requests, setRequests] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ bloodGroup: 'A+', unitsNeeded: '', hospitalId: '', urgency: 'NORMAL', notes: '' });

  const loadRequests = () => {
    API.get('/blood/my-requests').then((res) => setRequests(res.data)).catch(() => {});
  };

  useEffect(() => {
    loadRequests();
    API.get('/hospital/list').then((res) => setHospitals(res.data)).catch(() => {});
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await API.post('/blood/request', {
        ...form,
        unitsNeeded: Number(form.unitsNeeded),
        hospitalId: form.hospitalId ? Number(form.hospitalId) : null,
      });
      toast.success('Blood request submitted!');
      setForm({ bloodGroup: 'A+', unitsNeeded: '', hospitalId: '', urgency: 'NORMAL', notes: '' });
      loadRequests();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Request failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-red-600">❤️ LifeLink Receiver</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Hello, {user?.name}</span>
          <button onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6 max-w-3xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Request Blood</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
              <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
                {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Units Needed</label>
              <input type="number" name="unitsNeeded" min="1" required value={form.unitsNeeded} onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hospital (optional)</label>
            <select name="hospitalId" value={form.hospitalId} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
              <option value="">Any hospital</option>
              {hospitals.map((h) => <option key={h.id} value={h.id}>{h.hospitalName} — {h.city}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Urgency</label>
            <select name="urgency" value={form.urgency} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
              <option value="NORMAL">Normal</option>
              <option value="URGENT">Urgent</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" rows="2" />
          </div>
          <button type="submit" disabled={saving}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50">
            {saving ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>

        <div>
          <h2 className="font-semibold text-gray-800 mb-3">My Requests</h2>
          <div className="space-y-3">
            {requests.length === 0 ? (
              <div className="bg-white rounded-xl p-6 text-center border text-gray-500 text-sm">
                No requests yet.
              </div>
            ) : (
              requests.map((r) => (
                <div key={r.id} className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-800">{r.bloodGroup} — {r.unitsNeeded} units</p>
                    <p className="text-sm text-gray-500">{r.hospital?.hospitalName || 'Any hospital'}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[r.status] || 'bg-gray-100 text-gray-600'}`}>
                    {r.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}