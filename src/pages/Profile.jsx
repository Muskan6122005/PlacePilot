import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, Shield, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-academia-gold flex items-center gap-3">
          <User className="w-8 h-8 text-future-cyan" />
          Scholar Profile
        </h1>
        <p className="text-academia-parchment/60 font-mono mt-2">Personal terminal and configurations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="col-span-1 glass-panel p-8 flex flex-col items-center text-center border-t-4 border-t-future-cyan"
        >
          <div className="w-32 h-32 rounded-full bg-dark-700 border-4 border-dark-900 shadow-[0_0_20px_rgba(0,240,255,0.2)] flex items-center justify-center mb-6 overflow-hidden">
            <span className="text-4xl font-serif text-academia-gold">{user?.displayName?.charAt(0) || 'S'}</span>
          </div>
          <h2 className="text-2xl font-serif text-white mb-2">{user?.displayName || 'Scholar'}</h2>
          <p className="text-sm font-mono text-future-cyan px-3 py-1 bg-future-cyan/10 rounded-full border border-future-cyan/20">
            Tier 1 Candidate
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-1 md:col-span-2 space-y-6"
        >
          <div className="glass-panel p-8">
            <h3 className="text-xl font-serif text-academia-gold mb-6 border-b border-white/5 pb-4">Identity Matrix</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-academia-parchment/80 font-mono">
                <Mail className="w-5 h-5 text-academia-parchment/40" />
                <span>{user?.email || 'scholar@university.edu'}</span>
              </div>
              <div className="flex items-center gap-4 text-academia-parchment/80 font-mono">
                <Shield className="w-5 h-5 text-academia-parchment/40" />
                <span>ID: {user?.uid || 'SECURE-TERMINAL-ID'}</span>
              </div>
              <div className="flex items-center gap-4 text-academia-parchment/80 font-mono">
                <Activity className="w-5 h-5 text-academia-parchment/40" />
                <span>System Status: Fully Operational</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8">
             <h3 className="text-xl font-serif text-academia-gold mb-6 border-b border-white/5 pb-4">Preferences</h3>
             <div className="space-y-4">
               <label className="flex items-center gap-3 cursor-pointer">
                 <input type="checkbox" className="w-4 h-4 bg-dark-900 border-white/20 rounded text-future-cyan focus:ring-future-cyan focus:ring-offset-dark-900" defaultChecked />
                 <span className="font-mono text-sm text-academia-parchment/80">Receive Daily Protocol Reminders</span>
               </label>
               <label className="flex items-center gap-3 cursor-pointer">
                 <input type="checkbox" className="w-4 h-4 bg-dark-900 border-white/20 rounded text-future-cyan focus:ring-future-cyan focus:ring-offset-dark-900" defaultChecked />
                 <span className="font-mono text-sm text-academia-parchment/80">Sync Data to Cloud Neural Net</span>
               </label>
             </div>
             <button className="btn-primary mt-8 w-full sm:w-auto">Update Configuration</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
