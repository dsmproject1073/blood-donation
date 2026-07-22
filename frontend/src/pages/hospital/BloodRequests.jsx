import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import API from '../../api/axiosConfig';

const statusColor = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  APPROVED: 'bg-blue-100 text-blue-700',
  FULFILLED: 'bg-green-100 text-green-700',
  REJECTED: 'bg-red-100 text-red-700',
};

export default function BloodRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = () => {
    setLoading(true);
    API.get('/hospital/profile')
      .then((res) => API.get(`/blood/hospital-requests/${res.data.data.id}`))
      .then((res) => setRequests(res.data))
      .catch(() => setError('Complete your hospital profile in Inventory first.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/blood/requests/${id}/status?status=${status}`);
      toast.success(`Request marked ${status}`);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/hospital" className="text-red-600 font-bold">← Back</Link>
        <span className="text-xl font-bold text-gray-800">Blood Requests</span>
      </nav>

      <div className="p-6 max-w-2xl mx-auto space-y-3">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : error ? (
          <div className="bg-white rounded-xl p-8 text-center border text-gray-500">{error}</div>
        ) : requests.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border text-gray-500">No requests yet.</div>
        ) : (
          requests.map((r) => (
            <div key={r.id} className="bg-white rounded-xl p-5 shadow-sm border">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-semibold text-gray-800">{r.bloodGroup} — {r.unitsNeeded} units</p>
                  <p className="text-sm text-gray-500">Requested by {r.requester?.name}</p>
                  {r.notes && <p className="text-xs text-gray-400 mt-1">{r.notes}</p>}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor[r.status] || 'bg-gray-100 text-gray-600'}`}>
                  {r.status}
                </span>
              </div>
              {r.status === 'PENDING' && (
                <div className="flex gap-2 mt-3">
                  <button onClick={() => updateStatus(r.id, 'APPROVED')}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg">Approve</button>
                  <button onClick={() => updateStatus(r.id, 'REJECTED')}
                    className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs font-medium rounded-lg">Reject</button>
                </div>
              )}
              {r.status === 'APPROVED' && (
                <button onClick={() => updateStatus(r.id, 'FULFILLED')}
                  className="mt-3 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-lg">
                  Mark Fulfilled
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
