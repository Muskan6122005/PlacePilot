import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Code2, 
  BookOpen, 
  FileText, 
  Briefcase, 
  Building2, 
  User, 
  LogOut 
} from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'DSA Tracker', path: '/dsa', icon: Code2 },
  { name: 'Prep Hub', path: '/preparation-hub', icon: BookOpen },
  { name: 'Notes', path: '/notes', icon: FileText },
  { name: 'Resume Builder', path: '/resume', icon: Briefcase },
  { name: 'Companies', path: '/companies', icon: Building2 },
  { name: 'Profile', path: '/profile', icon: User },
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Failed to log out', error);
    }
  };

  return (
    <div className="w-64 h-screen fixed top-0 left-0 glass-panel border-l-0 border-y-0 rounded-none z-50 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-serif text-academia-gold font-bold flex items-center gap-2">
          <span className="text-future-cyan animate-pulse">⚡</span> PlacePilot
        </h1>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 relative group overflow-hidden',
              isActive 
                ? 'bg-future-cyan/10 text-future-cyan border border-future-cyan/30 shadow-[0_0_10px_rgba(0,240,255,0.2)]' 
                : 'text-academia-parchment/70 hover:text-academia-gold hover:bg-dark-700/50'
            )}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute left-0 top-0 w-1 h-full bg-future-cyan"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon className="w-5 h-5 z-10" />
                <span className="font-medium z-10">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-academia-parchment/70 hover:text-red-400 hover:bg-red-400/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
