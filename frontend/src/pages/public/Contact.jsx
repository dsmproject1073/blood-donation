import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thanks for reaching out! We\'ll get back to you soon.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b px-6 py-4 flex items-center gap-4">
        <Link to="/" className="text-red-600 font-bold text-xl">❤️ LifeLink</Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-700 font-medium">Contact</span>
      </nav>

      <div className="max-w-lg mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Get in Touch</h1>
        <p className="text-gray-500 mb-8">Questions, feedback, or partnership inquiries — we'd love to hear from you.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" required placeholder="Your Name" value={form.name} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
          <input name="email" type="email" required placeholder="Your Email" value={form.email} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
          <textarea name="message" required placeholder="Your Message" rows="5" value={form.message} onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
          <button type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-lg transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
