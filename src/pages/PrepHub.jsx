import { motion } from 'framer-motion';
import { BookOpen, Video, FileCheck, BrainCircuit, Database, Server, Users, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Core Subjects', icon: Server, desc: 'OS, DBMS, Computer Networks', path: '/notes?category=core' },
  { name: 'Aptitude', icon: BrainCircuit, desc: 'Quantitative, Logical, Verbal', extUrl: 'https://indiabix.com' },
  { name: 'SQL Practice', icon: Database, desc: 'Database querying masterclass', extUrl: 'https://www.hackerrank.com/domains/sql' },
  { name: 'Mock Interviews', icon: Users, desc: 'Peer-to-peer & AI interviews', extUrl: 'https://pramp.com' },
  { name: 'Video Lectures', icon: Video, desc: 'Curated YouTube playlists', extUrl: 'https://youtube.com' },
  { name: 'My Notes', icon: PenTool, desc: 'Your personal knowledge base', path: '/notes' },
];

export default function PrepHub() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-academia-gold flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-future-cyan" />
          Preparation Hub
        </h1>
        <p className="text-academia-parchment/60 font-mono mt-2">Centralized knowledge repository.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            {cat.path ? (
              <Link to={cat.path} className="block h-full">
                <HubCard cat={cat} />
              </Link>
            ) : (
              <a href={cat.extUrl} target="_blank" rel="noopener noreferrer" className="block h-full">
                <HubCard cat={cat} />
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function HubCard({ cat }) {
  return (
    <div className="glass-panel p-6 h-full flex flex-col items-start gap-4 transition-all duration-300 hover:border-future-cyan/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] group cursor-pointer relative overflow-hidden">
      <div className="absolute -right-10 -top-10 w-32 h-32 bg-future-cyan/5 rounded-full blur-2xl group-hover:bg-future-cyan/10 transition-colors" />
      <div className="p-3 bg-dark-700/50 rounded-xl border border-white/5 group-hover:border-future-cyan/30 transition-colors">
        <cat.icon className="w-6 h-6 text-academia-gold group-hover:text-future-cyan transition-colors" />
      </div>
      <div>
        <h3 className="text-xl font-serif text-white mb-2">{cat.name}</h3>
        <p className="text-sm text-academia-parchment/60 font-mono">{cat.desc}</p>
      </div>
    </div>
  );
}
