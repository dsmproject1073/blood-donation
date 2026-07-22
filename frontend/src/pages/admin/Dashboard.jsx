import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';
import API from '../../api/axiosConfig';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [requests, setRequests] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);

  const loadAll = () => {
    API.get('/admin/dashboard').then((r) => setStats(r.data)).catch(() => {});
    API.get('/admin/users').then((r) => setUsers(r.data)).catch(() => {});
    API.get('/admin/requests').then((r) => setRequests(r.data)).catch(() => {});
  };

  useEffect(() => { loadAll(); }, []);

  const toggleUser = async (id) => {
    try {
      await API.put(`/admin/users/${id}/toggle`);
      toast.success('User status updated');
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update user');
    }
  };

  const updateRequestStatus = async (id, status) => {
    try {
      await API.put(`/admin/requests/${id}/status?status=${status}`);
      toast.success(`Request marked ${status}`);
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update request');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-red-600">❤️ LifeLink Admin</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Hello, {user?.name}</span>
          <button onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

        {/* Stats cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Users', value: stats.totalUsers, color: 'blue' },
              { label: 'Total Donors', value: stats.totalDonors, color: 'green' },
              { label: 'Hospitals', value: stats.totalHospitals, color: 'purple' },
              { label: 'Pending Requests', value: stats.pendingRequests, color: 'red' },
            ].map((s) => (
              <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border">
                <p className="text-3xl font-bold text-gray-800">{s.value}</p>
                <p className="text-sm text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Users table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="font-semibold text-gray-800">All Users</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['ID', 'Name', 'Email', 'Role', 'Verified', 'Active', ''].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-gray-600 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{u.id}</td>
                    <td className="px-4 py-3 font-medium">{u.name}</td>
                    <td className="px-4 py-3 text-gray-500">{u.email}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                        {u.role?.name}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {u.isVerified
                        ? <span className="text-green-600 font-medium">✓ Yes</span>
                        : <span className="text-gray-400">No</span>}
                    </td>
                    <td className="px-4 py-3">
                      {u.isActive
                        ? <span className="text-green-600 font-medium">Active</span>
                        : <span className="text-red-500">Inactive</span>}
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleUser(u.id)}
                        className="text-xs text-red-600 hover:underline font-medium">
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Requests table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden mt-6">
          <div className="px-6 py-4 border-b">
            <h2 className="font-semibold text-gray-800">All Blood Requests</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['ID', 'Blood Group', 'Units', 'Requester', 'Hospital', 'Status', ''].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-gray-600 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {requests.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{r.id}</td>
                    <td className="px-4 py-3 font-medium">{r.bloodGroup}</td>
                    <td className="px-4 py-3">{r.unitsNeeded}</td>
                    <td className="px-4 py-3 text-gray-500">{r.requester?.name || '—'}</td>
                    <td className="px-4 py-3 text-gray-500">{r.hospital?.hospitalName || '—'}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                        {r.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 space-x-2">
                      {r.status === 'PENDING' && (
                        <>
                          <button onClick={() => updateRequestStatus(r.id, 'APPROVED')}
                            className="text-xs text-blue-600 hover:underline font-medium">Approve</button>
                          <button onClick={() => updateRequestStatus(r.id, 'REJECTED')}
                            className="text-xs text-gray-500 hover:underline font-medium">Reject</button>
                        </>
                      )}
                      {r.status === 'APPROVED' && (
                        <button onClick={() => updateRequestStatus(r.id, 'FULFILLED')}
                          className="text-xs text-green-600 hover:underline font-medium">Fulfill</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {requests.length === 0 && (
              <p className="text-center text-gray-400 text-sm py-6">No requests yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}