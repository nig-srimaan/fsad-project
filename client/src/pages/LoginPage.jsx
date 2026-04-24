import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-extrabold mb-2 tracking-tight" style={{ fontFamily: 'Syne, sans-serif' }}>Welcome back</h1>
        <p className="text-white/40 text-sm mb-8">Sign in to your account</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-4 py-3 rounded-xl">{error}</div>}
          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#e8c547]/50 transition-colors" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-xs text-white/40 uppercase tracking-wider mb-1.5">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#e8c547]/50 transition-colors" placeholder="••••••••" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-[#e8c547] text-black font-bold py-3.5 rounded-xl hover:bg-[#f0d060] active:scale-[0.98] transition-all disabled:opacity-50 mt-2" style={{ fontFamily: 'Syne, sans-serif' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="text-center text-sm text-white/30 mt-6">Don't have an account? <Link to="/register" className="text-[#e8c547] hover:underline">Sign Up</Link></p>
      </div>
    </div>
  );
}
