import { useState, useId } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const emailId = useId();
  const passwordId = useId();
  const errorId = useId();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      const { data } = await authAPI.login(form);
      localStorage.setItem('user', JSON.stringify(data));
      onLogin(data);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rwanda-blue via-blue-800 to-blue-900 p-4">
      <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-rwanda-blue rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg" aria-hidden="true">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">COPM System</h1>
          <p className="text-sm text-gray-500 mt-1">Sign in to your account</p>
        </div>

        {error && (
          <div
            id={errorId}
            role="alert"
            className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3 mb-4 text-center"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" aria-describedby={error ? errorId : undefined}>
          <div>
            <label htmlFor={emailId} className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              id={emailId}
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              aria-required="true"
              autoComplete="email"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none transition-all"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label htmlFor={passwordId} className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              id={passwordId}
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              aria-required="true"
              autoComplete="current-password"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-rwanda-blue focus:border-rwanda-blue outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            aria-busy={loading}
            className="w-full bg-rwanda-blue text-white py-2.5 rounded-lg hover:bg-blue-800 disabled:opacity-50 transition-all font-medium shadow-md hover:shadow-lg"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-6" aria-label="Default login credentials: admin at example dot com with password password one two three">
          Default: admin@example.com / password123
        </p>
      </div>
    </div>
  );
};

export default Login;