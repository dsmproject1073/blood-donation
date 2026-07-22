import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from './routes/ProtectedRoute';

import Home from './pages/public/Home';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import SearchBlood from './pages/public/SearchBlood';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import AdminDashboard from './pages/admin/Dashboard';
import DonorDashboard from './pages/donor/Dashboard';
import DonorProfile from './pages/donor/DonorProfile';
import BookAppointment from './pages/donor/BookAppointment';
import DonationHistory from './pages/donor/DonationHistory';
import HospitalDashboard from './pages/hospital/Dashboard';
import HospitalInventory from './pages/hospital/Inventory';
import HospitalBloodRequests from './pages/hospital/BloodRequests';
import HospitalAppointments from './pages/hospital/Appointments';
import ReceiverDashboard from './pages/receiver/Dashboard';
import Unauthorized from './pages/public/Unauthorized';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        {/* Public */}
        <Route path="/"            element={<Home />} />
        <Route path="/about"       element={<About />} />
        <Route path="/contact"     element={<Contact />} />
        <Route path="/search"      element={<SearchBlood />} />
        <Route path="/login"       element={<Login />} />
        <Route path="/register"    element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Admin */}
        <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Route>

        {/* Donor */}
        <Route element={<ProtectedRoute allowedRoles={['DONOR']} />}>
          <Route path="/donor" element={<DonorDashboard />} />
          <Route path="/donor/profile" element={<DonorProfile />} />
          <Route path="/donor/appointment" element={<BookAppointment />} />
          <Route path="/donor/history" element={<DonationHistory />} />
        </Route>

        {/* Hospital */}
        <Route element={<ProtectedRoute allowedRoles={['HOSPITAL']} />}>
          <Route path="/hospital" element={<HospitalDashboard />} />
          <Route path="/hospital/inventory" element={<HospitalInventory />} />
          <Route path="/hospital/requests" element={<HospitalBloodRequests />} />
          <Route path="/hospital/appointments" element={<HospitalAppointments />} />
        </Route>

       {/* Receiver */}
        <Route element={<ProtectedRoute allowedRoles={['RECEIVER']} />}>
          <Route path="/receiver" element={<ReceiverDashboard />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}