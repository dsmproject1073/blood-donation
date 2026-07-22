import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/" className="text-red-600 font-bold text-xl">❤️ LifeLink</Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-700 font-medium">About</span>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">About LifeLink</h1>
        <p className="text-gray-600 leading-relaxed mb-4">
          LifeLink connects blood donors, hospitals, and people in need of blood in real time.
          Our mission is simple: make it easier to find and give blood when it matters most.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          Donors can register, track their availability, and book donation appointments at
          partner hospitals. Hospitals can manage their blood inventory and respond to requests
          quickly. Together, we help save lives one donation at a time.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { title: 'For Donors', desc: 'Register once, donate whenever you\'re available, track your donation history.' },
            { title: 'For Hospitals', desc: 'Manage blood stock levels and respond to incoming requests efficiently.' },
            { title: 'For Everyone', desc: 'Search for available blood by type and location, any time.' },
          ].map((c) => (
            <div key={c.title} className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
              <p className="text-sm text-gray-500">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
