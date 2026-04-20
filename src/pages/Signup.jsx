import { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Wallet, AlertTriangle } from 'lucide-react';

export default function Signup() {
  const emailRef = useRef();
  const passwordRef = useRef();
  const passwordConfirmRef = useRef();
  const { signup, isConfigured } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isConfigured) {
      setError('Firebase is not configured. Please set up your .env file first.');
      return;
    }

    if (passwordRef.current.value !== passwordConfirmRef.current.value) {
      return setError('Passwords do not match.');
    }

    if (passwordRef.current.value.length < 6) {
      return setError('Password must be at least 6 characters.');
    }

    try {
      setError('');
      setLoading(true);
      await signup(emailRef.current.value, passwordRef.current.value);
      navigate('/');
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setError('An account with this email already exists.');
      } else {
        setError('Failed to create account. Please try again.');
      }
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[var(--theme-bg-main)] transition-colors duration-200">
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="glass-panel w-full max-w-md p-8 relative z-10">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-indigo-500/20 rounded-2xl flex items-center justify-center mb-4 border border-indigo-500/30">
            <Wallet className="w-8 h-8 text-indigo-400" />
          </div>
          <h2 className="text-2xl font-bold text-[var(--theme-text-main)] mb-2">Create Account</h2>
          <p className="text-[var(--theme-text-muted)] text-sm">Join SmartSpend to manage your finances</p>
        </div>

        {!isConfigured && (
          <div className="bg-amber-500/10 border border-amber-500/40 text-amber-600 dark:text-amber-400 p-4 rounded-xl mb-6 text-sm flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold mb-1">App Not Configured</p>
              <p className="text-xs opacity-90">Firebase credentials are missing. Create a <code className="bg-amber-500/20 px-1 rounded">.env</code> file with your Firebase config to enable sign up.</p>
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
            <input type="password" ref={passwordRef} required className="glass-input" placeholder="Min. 6 characters" />
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--theme-text-muted)] mb-1">Confirm Password</label>
            <input type="password" ref={passwordConfirmRef} required className="glass-input" placeholder="••••••••" />
          </div>
          <button
            disabled={loading || !isConfigured}
            type="submit"
            className="w-full btn-primary bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 shadow-indigo-500/25 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[var(--theme-text-muted)]">
          Already have an account? <Link to="/login" className="text-indigo-400 hover:text-indigo-300 transition-colors">Log In</Link>
        </div>
      </div>
    </div>
  );
}
