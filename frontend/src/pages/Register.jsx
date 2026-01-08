import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Input, Select } from '../components/Form';
import { Button } from '../components/Button';
import { DEPARTMENTS } from '../utils/constants';
import { FiUser, FiMail, FiLock, FiPhone, FiBook } from 'react-icons/fi';

export const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    department: '',
    batch: '',
    cgpa: '',
    phone: '',
  });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.email || !formData.password || !formData.department || !formData.batch || !formData.cgpa) {
      alert('Please fill in all required fields');
      return;
    }

    setLoading(true);

    try {
      await register({
        ...formData,
        batch: parseInt(formData.batch),
        cgpa: parseFloat(formData.cgpa),
      });
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 px-4 py-12 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-primary-500/10 to-blue-500/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-emerald-500/10 to-primary-500/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-700 shadow-lg shadow-primary-500/30">
            <span className="text-2xl font-bold text-white">LTP</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900">Create Your Account</h1>
          <p className="mt-2 text-lg text-slate-600">Join thousands of students on the platform</p>
        </div>

        {/* Registration Card */}
        <div className="card-elevated p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name and Email Row */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-900 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    className="input pl-12"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-900 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="input pl-12"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Password and Phone Row */}
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-slate-900 mb-2">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    className="input pl-12"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-900 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 9876543210"
                    className="input pl-12"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
            </div>

            {/* Department and Batch Row */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <label htmlFor="department" className="block text-sm font-semibold text-slate-900 mb-2">
                  Department
                </label>
                <select
                  id="department"
                  className="input"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  required
                >
                  <option value="">Select Department</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="batch" className="block text-sm font-semibold text-slate-900 mb-2">
                  Batch Year
                </label>
                <input
                  id="batch"
                  type="number"
                  placeholder="2024"
                  min="2020"
                  max="2030"
                  className="input"
                  value={formData.batch}
                  onChange={(e) => setFormData({ ...formData, batch: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* CGPA Row */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <label htmlFor="cgpa" className="block text-sm font-semibold text-slate-900 mb-2">
                  CGPA
                </label>
                <input
                  id="cgpa"
                  type="number"
                  placeholder="8.5"
                  step="0.01"
                  min="0"
                  max="10"
                  className="input"
                  value={formData.cgpa}
                  onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                  required
                />
              </div>
              <div className="text-sm text-slate-600 flex items-end">
                <p>Out of 10</p>
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="mt-8 w-full" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          {/* Login Link */}
          <div className="mt-8 border-t border-slate-200 pt-6 text-center">
            <p className="text-slate-600">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="font-semibold text-primary-600 hover:text-primary-700 transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
