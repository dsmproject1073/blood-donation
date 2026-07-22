import { Link } from 'react-router-dom';
import ChatbotWidget from '../../components/Chatbot/ChatbotWidget';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <span className="text-2xl font-bold text-red-600">❤️ LifeLink</span>
        <div className="flex gap-4 items-center">
          <Link to="/search" className="px-4 py-2 text-gray-600 hover:text-red-600 font-medium transition">
            Search Blood
          </Link>
          <Link to="/about" className="px-4 py-2 text-gray-600 hover:text-red-600 font-medium transition">
            About
          </Link>
          <Link to="/contact" className="px-4 py-2 text-gray-600 hover:text-red-600 font-medium transition">
            Contact
          </Link>
          <Link to="/login"
            className="px-4 py-2 text-gray-600 hover:text-red-600 font-medium transition">
            Login
          </Link>
          <Link to="/register"
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-red-50 to-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Save Lives with <span className="text-red-600">LifeLink</span>
        </h1>
        <p className="text-xl text-gray-500 mb-8 max-w-xl mx-auto">
          Connect blood donors with those in need. Every drop counts.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/register"
            className="px-8 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition text-lg">
            Become a Donor
          </Link>
          <Link to="/register"
            className="px-8 py-3 border-2 border-red-600 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition text-lg">
            Request Blood
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: 'Donors Registered', value: '10,000+' },
            { label: 'Lives Saved', value: '25,000+' },
            { label: 'Hospitals Partnered', value: '500+' },
            { label: 'Cities Covered', value: '100+' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm">
              <p className="text-3xl font-bold text-red-600">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { step: '1', title: 'Register', desc: 'Sign up as a donor, hospital, or receiver in minutes.' },
            { step: '2', title: 'Connect', desc: 'Find donors or hospitals near you with matching blood groups.' },
            { step: '3', title: 'Save Lives', desc: 'Donate blood and help someone in need today.' },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <ChatbotWidget />
    </div>
  );
}