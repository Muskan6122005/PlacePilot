import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== passwordConfirm) {
      return setError('Passcodes do not match');
    }
    try {
      setError('');
      setLoading(true);
      await signup(email, password, name);
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to initialize access: ' + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 glass-panel"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-serif text-academia-gold font-bold flex justify-center items-center gap-2 mb-2">
            <span className="text-future-cyan animate-pulse">⚡</span> PlacePilot
          </h1>
          <p className="text-academia-parchment/60 font-mono text-sm">Register as a new scholar</p>
        </div>

        {error && <div className="bg-red-500/10 border border-red-500 text-red-400 p-3 rounded-lg mb-6 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-academia-parchment/80 mb-1">Full Name</label>
            <input
              type="text"
              required
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-academia-parchment/80 mb-1">Email Terminal</label>
            <input
              type="email"
              required
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="scholar@university.edu"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-academia-parchment/80 mb-1">Passcode</label>
            <input
              type="password"
              required
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-academia-parchment/80 mb-1">Confirm Passcode</label>
            <input
              type="password"
              required
              className="input-field"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          
          <button
            disabled={loading}
            className="w-full btn-cyber mt-6"
            type="submit"
          >
            {loading ? 'Initializing...' : 'Register Protocol'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-academia-parchment/60">
          Already registered? <Link to="/login" className="text-future-cyan hover:underline hover:text-academia-gold transition-colors">Access Portal</Link>
        </div>
      </motion.div>
    </div>
  );
}
