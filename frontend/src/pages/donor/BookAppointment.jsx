import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

export default function BookAppointment() {
  const [hospitals, setHospitals] = useState([]);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    hospitalId: '', scheduledDate: '', scheduledTime: '', notes: ''
  });

  useEffect(() => {
    API.get('/hospital/list')
      .then((res) => setHospitals(res.data))
      .catch(() => toast.error('Could not load hospitals'));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.hospitalId) {
      toast.error('Please select a hospital');
      return;
    }
    setSaving(true);
    try {
      await API.post('/appointments/book', {
        ...form,
        hospitalId: Number(form.hospitalId),
        scheduledTime: form.scheduledTime + ':00'
      });
      toast.success('Appointment booked!');
      navigate('/donor/history');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/donor" className="text-red-600 font-bold">← Back</Link>
        <span className="text-xl font-bold text-gray-800">Book Appointment</span>
      </nav>

      <div className="p-6 max-w-lg mx-auto">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-6 shadow-sm border space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Hospital</label>
            <select name="hospitalId" required value={form.hospitalId} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm">
              <option value="">Select a hospital</option>
              {hospitals.map((h) => (
                <option key={h.id} value={h.id}>{h.hospitalName} — {h.city}</option>
              ))}
            </select>
            {hospitals.length === 0 && (
              <p className="text-xs text-amber-600 mt-1">No hospitals registered yet — a hospital needs to sign up first.</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input type="date" name="scheduledDate" required value={form.scheduledDate} onChange={handleChange}
              min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
            <input type="time" name="scheduledTime" required value={form.scheduledTime} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
            <textarea name="notes" value={form.notes} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" rows="2" />
          </div>
          <button type="submit" disabled={saving}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition disabled:opacity-50">
            {saving ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      </div>
    </div>
  );
}
