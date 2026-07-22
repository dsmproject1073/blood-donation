import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

const statusColor = {
  BOOKED: 'bg-blue-100 text-blue-700',
  COMPLETED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-gray-100 text-gray-600',
};

export default function DonationHistory() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    API.get('/appointments/my')
      .then((res) => setAppointments(res.data))
      .catch(() => toast.error('Could not load appointments'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleCancel = async (id) => {
    try {
      await API.put(`/appointments/${id}/cancel`);
      toast.success('Appointment cancelled');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Cancel failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/donor" className="text-red-600 font-bold">← Back</Link>
        <span className="text-xl font-bold text-gray-800">My Appointments</span>
      </nav>

      <div className="p-6 max-w-2xl mx-auto space-y-3">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : appointments.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border">
            <p className="text-gray-500 mb-4">No appointments yet.</p>
            <Link to="/donor/appointment" className="text-red-600 font-medium hover:underline">Book one now →</Link>
          </div>
        ) : (
          appointments.map((a) => (
            <div key={a.id} className="bg-white rounded-xl p-5 shadow-sm border flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-800">{a.hospital?.hospitalName || 'Hospital'}</p>
                <p className="text-sm text-gray-500">{a.scheduledDate} at {a.scheduledTime}</p>
                {a.notes && <p className="text-xs text-gray-400 mt-1">{a.notes}</p>}
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[a.status] || 'bg-gray-100 text-gray-600'}`}>
                  {a.status}
                </span>
                {a.status === 'BOOKED' && (
                  <button onClick={() => handleCancel(a.id)} className="text-xs text-red-600 hover:underline">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
