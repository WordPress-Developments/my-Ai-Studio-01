
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-32 pb-10 px-6 border-t border-white/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none select-none pointer-events-none opacity-20">
        <span className="text-[20vw] font-display font-black text-white whitespace-nowrap -ml-10">TRUST</span>
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div>
          <h3 className="text-2xl font-display font-bold text-white mb-6">Are you a 1%er? Let's talk.</h3>
          <form 
            action="https://formspree.io/f/xnjjprvo" 
            method="POST" 
            className="flex flex-col sm:flex-row gap-4"
          >
            <input 
              type="email" 
              name="email"
              required
              placeholder="partner@deckingleads.com" 
              className="bg-white/10 border border-white/10 px-4 py-3 rounded text-sm w-full sm:w-64 focus:outline-none focus:border-accent text-white placeholder-gray-500"
            />
            <input type="hidden" name="_subject" value="New Audit Request from Footer" />
            <button 
              type="submit"
              className="bg-accent text-white px-6 py-3 rounded font-bold text-sm hover:bg-white hover:text-black transition-colors"
            >
              AUDIT ME
            </button>
          </form>
        </div>
        
        <div className="flex gap-12 text-sm text-gray-500 font-mono tracking-wider uppercase">
          <div className="flex flex-col gap-3">
            <span className="text-white">Proof</span>
            <a href="#" className="hover:text-accent transition-colors">Client Interviews</a>
            <a href="#" className="hover:text-accent transition-colors">My Story</a>
            <a href="#" className="hover:text-accent transition-colors">No Ghosts</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-white">Legal</span>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1400px] mx-auto mt-20 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 font-mono uppercase">
        <span>© 2025 DECKINGLEADS.COM. SEARCHABLE. ACCOUNTABLE. REAL.</span>
        <span className="mt-2 md:mt-0">NEW YORK / AUSTIN / LONDON</span>
      </div>
    </footer>
  );
};

export default Footer;
