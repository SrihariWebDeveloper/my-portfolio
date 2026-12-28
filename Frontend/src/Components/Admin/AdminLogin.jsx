import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../../api/client.js';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api
      .get('/admin/auth/me')
      .then(() => {
        if (active) navigate('/admin', { replace: true });
      })
      .catch(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await api.post('/admin/auth/login', { email, password });
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#FAF6F0] text-[#57534E]">
        <p className="text-sm font-medium">Verifying admin session...</p>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#FAF6F0] px-4 py-10 text-[#1C1917]">
      <div className="w-full max-w-md border border-[#E7E0D6] bg-white p-8 shadow-sm">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 bg-[#EFECE6] px-3 py-1 text-xs font-medium text-[#292524]">
            <i className="bi bi-shield-lock-fill" />
            Private Admin Portal
          </span>
          <h1 className="font-editorial mt-3 text-3xl font-normal text-[#1C1917]">Admin Sign In</h1>
          <p className="mt-1 text-sm text-[#78716C]">
            Sign in with your authorized administrator credentials to manage your portfolio.
          </p>
        </div>

        {error && (
          <div className="mb-4 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-medium text-[#292524]">
            Email Address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="mt-1.5 h-11 w-full border border-[#D6CFC4] bg-[#FAF6F0] px-3.5 text-sm text-[#1C1917] outline-none transition focus:border-[#1C1917]"
            />
          </label>

          <label className="block text-sm font-medium text-[#292524]">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-1.5 h-11 w-full border border-[#D6CFC4] bg-[#FAF6F0] px-3.5 text-sm text-[#1C1917] outline-none transition focus:border-[#1C1917]"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex h-11 w-full items-center justify-center bg-[#1C1917] text-sm font-medium text-[#FAF6F0] transition hover:bg-[#292524] disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to Dashboard'}
          </button>
        </form>

        <div className="mt-6 border-t border-[#E7E0D6] pt-4 text-center">
          <Link to="/" className="text-xs font-medium text-[#78716C] hover:text-[#1C1917]">
            ← Return to Public Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
