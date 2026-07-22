import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api/axiosConfig';

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    API.get('/hospital/profile')
      .then((res) => API.get(`/appointments/hospital/${res.data.data.id}`))
      .then((res) => setAppointments(res.data))
      .catch(() => setError('Complete your hospital profile in Inventory first.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/hospital" className="text-red-600 font-bold">← Back</Link>
        <span className="text-xl font-bold text-gray-800">Donor Appointments</span>
      </nav>

      <div className="p-6 max-w-2xl mx-auto space-y-3">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : error ? (
          <div className="bg-white rounded-xl p-8 text-center border text-gray-500">{error}</div>
        ) : appointments.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border text-gray-500">No appointments booked yet.</div>
        ) : (
          appointments.map((a) => (
            <div key={a.id} className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-800">{a.donor?.user?.name || 'Donor'}</p>
                <p className="text-sm text-gray-500">{a.scheduledDate} at {a.scheduledTime}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                {a.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
