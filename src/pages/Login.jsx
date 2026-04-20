import { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, AlertTriangle } from 'lucide-react';

export default function Login() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const { login, isConfigured } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isConfigured) {
      setError('Firebase is not configured. Please set up your .env file first.');
      return;
    }
    try {
      setError('');
      setLoading(true);
      await login(emailRef.current.value, passwordRef.current.value);
      navigate('/');
    } catch (err) {
      setError('Invalid email or password. Please try again.');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[var(--theme-bg-main)] transition-colors duration-200">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-primary-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="glass-panel w-full max-w-md p-8 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-primary-500/20 rounded-2xl flex items-center justify-center mb-4 border border-primary-500/30">
            <Wallet className="w-8 h-8 text-primary-400" />
          </div>
          <h2 className="text-2xl font-bold text-[var(--theme-text-main)] mb-2">Welcome Back</h2>
          <p className="text-[var(--theme-text-muted)] text-sm">Sign in to continue to SmartSpend</p>
        </div>

        {/* Firebase not configured warning */}
        {!isConfigured && (
          <div className="bg-amber-500/10 border border-amber-500/40 text-amber-600 dark:text-amber-400 p-4 rounded-xl mb-6 text-sm flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">App Not Configured</p>
              <p className="text-xs opacity-90">Firebase credentials are missing. Create a <code className="bg-amber-500/20 px-1 rounded">.env</code> file with your Firebase config to enable login.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Email</label>
            <input type="email" ref={emailRef} required className="glass-input" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Password</label>
            <input type="password" ref={passwordRef} required className="glass-input" placeholder="••••••••" />
          </div>
          <button
            disabled={loading || !isConfigured}
            type="submit"
            className="w-full btn-primary mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in...' : 'Log In'}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-2 text-sm text-[var(--theme-text-muted)]">
          <div>Need an account? <Link to="/signup" className="text-primary-400 hover:text-primary-300 transition-colors">Sign Up</Link></div>
          <Link to="/admin/login" className="text-xs text-[var(--theme-text-muted)] hover:text-[var(--theme-text-main)] opacity-60 hover:opacity-100 transition-all mt-2">Admin Access</Link>
        </div>
      </div>
    </div>
  );
}
