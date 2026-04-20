import { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL;

export default function AdminLogin() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { login, logout } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const enteredEmail = emailRef.current.value.trim().toLowerCase();
    const adminEmail = ADMIN_EMAIL?.trim().toLowerCase();

    // Block immediately if email doesn't match admin email
    if (!adminEmail || enteredEmail !== adminEmail) {
      setError('Access denied. You are not authorized to access the admin panel.');
      setLoading(false);
      return;
    }

    try {
      await login(enteredEmail, passwordRef.current.value);
      navigate('/admin');
    } catch (err) {
      // Log out just in case Firebase cached a session
      try { await logout(); } catch (_) {}
      if (err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setError('Incorrect passphrase. Try again.');
      } else if (err.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Try again later.');
      } else {
        setError('Admin verification failed. Authorized personnel only.');
      }
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[var(--theme-bg-main)] transition-colors duration-200">
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-danger/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="glass-panel w-full max-w-md p-8 relative z-10 border-t-4 border-t-danger">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-danger/20 rounded-2xl flex items-center justify-center mb-4 border border-danger/30">
            <ShieldAlert className="w-8 h-8 text-danger" />
          </div>
          <h2 className="text-2xl font-bold text-[var(--theme-text-main)] mb-2">Admin Gateway</h2>
          <p className="text-[var(--theme-text-muted)] text-sm">Authorized Access Only</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Admin Email</label>
            <input type="email" ref={emailRef} required className="glass-input" placeholder="admin@yourcompany.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Passphrase</label>
            <input type="password" ref={passwordRef} required className="glass-input" placeholder="••••••••" />
          </div>
          <button disabled={loading} type="submit" className="w-full mt-6 py-3 rounded-xl font-medium text-white bg-danger hover:bg-red-600 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? 'Verifying...' : 'Verify & Enter'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[var(--theme-text-muted)]">
          <Link to="/login" className="text-primary-400 hover:text-primary-300 transition-colors">Return to standard login</Link>
        </div>
      </div>
    </div>
  );
}
