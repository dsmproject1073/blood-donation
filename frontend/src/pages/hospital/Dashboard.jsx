import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function HospitalDashboard() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-red-600">❤️ LifeLink Hospital</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Hello, {user?.name}</span>
          <button onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700">
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Hospital Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { title: 'Blood Inventory', desc: 'Manage your blood stock', icon: '🩸', link: '/hospital/inventory' },
            { title: 'Blood Requests', desc: 'View and handle requests', icon: '📋', link: '/hospital/requests' },
            { title: 'Appointments', desc: 'Manage donor appointments', icon: '📅', link: '/hospital/appointments' },
          ].map((card) => (
            <Link key={card.title} to={card.link} className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition cursor-pointer block">
              <div className="text-3xl mb-3">{card.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-1">{card.title}</h3>
              <p className="text-sm text-gray-500">{card.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}