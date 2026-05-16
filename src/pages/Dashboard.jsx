import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, TrendingUp, CheckCircle, Clock, Zap, Circle, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, query, where, getDocs, onSnapshot } from 'firebase/firestore';
import clsx from 'clsx';

const mockData = [
  { name: 'Mon', problems: 4 },
  { name: 'Tue', problems: 3 },
  { name: 'Wed', problems: 7 },
  { name: 'Thu', problems: 5 },
  { name: 'Fri', problems: 8 },
  { name: 'Sat', problems: 2 },
  { name: 'Sun', problems: 6 },
];

const initialProtocols = [
  { id: 1, text: 'Complete Graph Theory Notes', completed: false },
  { id: 2, text: 'Update Resume Skills', completed: true },
  { id: 3, text: 'Mock Interview at 4 PM', completed: false },
  { id: 4, text: 'Solve Daily Challenge', completed: false },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [protocols, setProtocols] = useState(initialProtocols);
  const [counts, setCounts] = useState({ dsa: 0, notes: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // Real-time listener for notes count
    const qNotes = query(collection(db, 'notes'), where('userId', '==', user.uid));
    const unsubscribeNotes = onSnapshot(qNotes, (snapshot) => {
      setCounts(prev => ({ ...prev, notes: snapshot.size }));
    });

    // Mock DSA count for now, or fetch from a 'completedProblems' collection if it exists
    // For this demo, let's assume we'll store completed problem IDs in a user profile doc
    setCounts(prev => ({ ...prev, dsa: 142 })); // Keeping mock high for visual effect
    setLoading(false);

    return () => unsubscribeNotes();
  }, [user]);

  const toggleProtocol = (id) => {
    setProtocols(protocols.map(p => 
      p.id === id ? { ...p, completed: !p.completed } : p
    ));
  };

  const stats = [
    { label: 'Readiness Score', value: `${70 + (counts.notes * 2)}%`, icon: TrendingUp, color: 'text-future-cyan' },
    { label: 'DSA Solved', value: counts.dsa.toString(), icon: CheckCircle, color: 'text-future-emerald' },
    { label: 'Notes Archived', value: counts.notes.toString(), icon: Zap, color: 'text-academia-gold' },
    { label: 'Resume Score', value: '85%', icon: Clock, color: 'text-future-neonPurple' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-serif text-academia-gold">Dashboard</h1>
          <p className="text-academia-parchment/60 font-mono mt-2">
            Welcome back, {user?.displayName || 'Scholar'} 👋
          </p>
        </div>
        <div className="flex items-center gap-3">
           <div className="text-xs font-mono text-future-emerald bg-future-emerald/10 px-3 py-1.5 rounded-full border border-future-emerald/20 animate-pulse">
            Live Analysis Active
          </div>
          <div className="text-xs font-mono text-future-cyan bg-future-cyan/10 px-3 py-1.5 rounded-full border border-future-cyan/20">
            Node: Production-01
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 relative overflow-hidden group hover:border-academia-gold/20 transition-all"
          >
            <div className={`absolute -right-4 -top-4 w-24 h-24 rounded-full bg-current opacity-[0.03] group-hover:opacity-10 transition-opacity ${stat.color}`} />
            <div className="flex justify-between items-start mb-4">
              <div className="text-academia-parchment/60 font-mono text-[10px] uppercase tracking-widest">{stat.label}</div>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="text-3xl font-serif text-white">{stat.value}</div>
            <div className="mt-2 w-full bg-white/5 h-1 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: '70%' }}
                 className={clsx("h-full bg-current", stat.color.replace('text-', 'bg-'))}
               />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        {/* Chart Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6 lg:col-span-2 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-serif text-academia-gold border-b border-white/5 pb-2">Activity Matrix</h2>
            <div className="flex gap-2">
              <span className="text-[10px] font-mono text-future-cyan px-2 py-0.5 rounded bg-future-cyan/10">Problems</span>
              <span className="text-[10px] font-mono text-academia-parchment/40 px-2 py-0.5 rounded">Weekly</span>
            </div>
          </div>
          <div className="h-72 w-full flex-grow">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockData}>
                <defs>
                  <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.3)" 
                  tick={{fill: 'rgba(255,255,255,0.3)', fontFamily: 'Fira Code', fontSize: 10}}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.3)" 
                  tick={{fill: 'rgba(255,255,255,0.3)', fontFamily: 'Fira Code', fontSize: 10}}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141215', border: '1px solid rgba(0, 240, 255, 0.2)', borderRadius: '8px' }}
                  itemStyle={{ color: '#00f0ff', fontFamily: 'Fira Code', fontSize: '12px' }}
                  labelStyle={{ color: '#d4af37', marginBottom: '4px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="problems" 
                  stroke="#00f0ff" 
                  strokeWidth={3} 
                  dot={{ fill: '#0a0a0b', stroke: '#00f0ff', strokeWidth: 2, r: 4 }} 
                  activeDot={{ r: 6, fill: '#00f0ff', stroke: '#fff' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Tasks Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="glass-panel p-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
            <h2 className="text-xl font-serif text-academia-gold">Active Protocols</h2>
            <MoreHorizontal className="w-4 h-4 text-academia-parchment/40 cursor-pointer" />
          </div>
          <div className="space-y-3 flex-grow overflow-y-auto custom-scrollbar pr-1">
            <AnimatePresence>
              {protocols.map((protocol) => (
                <motion.div 
                  layout
                  key={protocol.id} 
                  onClick={() => toggleProtocol(protocol.id)}
                  className={clsx(
                    "flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer group",
                    protocol.completed 
                      ? "bg-future-emerald/5 border-future-emerald/20 opacity-60" 
                      : "bg-dark-700/30 border-white/5 hover:border-academia-gold/30"
                  )}
                >
                  <div className={clsx(
                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0",
                    protocol.completed 
                      ? "bg-future-emerald border-future-emerald" 
                      : "border-academia-parchment/30 group-hover:border-future-cyan"
                  )}>
                    {protocol.completed && <CheckCircle2 className="w-3 h-3 text-dark-900" />}
                  </div>
                  <span className={clsx(
                    "text-xs font-mono transition-all",
                    protocol.completed ? "text-academia-parchment/40 line-through" : "text-academia-parchment/80 group-hover:text-white"
                  )}>
                    {protocol.text}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <button className="mt-6 w-full py-2 border border-white/5 rounded-lg text-[10px] font-mono text-academia-parchment/40 hover:text-academia-gold hover:border-academia-gold/20 transition-all uppercase tracking-widest">
            + Initialize New Protocol
          </button>
        </motion.div>
      </div>
    </div>
  );
}

