
import React from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

interface NavbarProps {
  onApplyClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onApplyClick }) => {
  const magneticButton = useMagnetic();

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#" className="group">
          <span className="font-display font-bold text-xl tracking-tighter text-black group-hover:text-accent transition-colors">
            DECKING<span className="text-accent group-hover:text-black transition-colors">//</span>LEADS
          </span>
        </a>
        <div className="hidden md:flex gap-8 text-xs font-mono tracking-widest text-gray-500">
          <a href="#systems" className="hover:text-black transition-colors">[01] INTEGRITY</a>
          <a href="#results" className="hover:text-black transition-colors">[02] EXECUTION</a>
          <a href="#process" className="hover:text-black transition-colors">[03] THE EXPERT</a>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden lg:block text-[10px] font-mono text-gray-500 flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            STATUS: ONLINE
          </span>
          <button 
            {...magneticButton}
            onClick={onApplyClick}
            className="border border-black/10 px-6 py-2 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-black hover:text-white transition-all shadow-sm"
          >
            Apply For Access
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
