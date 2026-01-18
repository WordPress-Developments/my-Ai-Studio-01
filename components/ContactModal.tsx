
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Icon } from '@iconify/react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(modalRef.current, { opacity: 1, pointerEvents: 'auto', duration: 0.3 });
      gsap.fromTo(contentRef.current, 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", delay: 0.1 }
      );
    } else {
      gsap.to(modalRef.current, { opacity: 0, pointerEvents: 'none', duration: 0.3 });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      ref={modalRef} 
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm opacity-0 pointer-events-none"
      onClick={onClose}
    >
      <div 
        ref={contentRef}
        className="bg-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
        >
          <Icon icon="lucide:x" className="w-6 h-6" />
        </button>

        <div className="p-8 md:p-12">
          <div className="mb-8">
            <span className="text-accent font-mono text-[10px] tracking-widest uppercase block mb-2">/// Application</span>
            <h2 className="font-display font-bold text-3xl text-black">Apply For Access</h2>
            <p className="text-gray-500 text-sm mt-2">Only working with serious deck builders. We'll audit your market and get back to you within 24 hours.</p>
          </div>

          <form 
            action="https://formspree.io/f/xnjjprvo" 
            method="POST" 
            className="space-y-4"
          >
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-gray-400 mb-1">Your Name</label>
              <input 
                type="text" 
                name="name" 
                required 
                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-accent"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-gray-400 mb-1">Company Email</label>
              <input 
                type="email" 
                name="email" 
                required 
                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-accent"
                placeholder="john@deckcompany.com"
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono font-bold uppercase text-gray-400 mb-1">Monthly Revenue</label>
              <select 
                name="revenue" 
                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded text-sm focus:outline-none focus:border-accent"
              >
                <option value="under-25k">Under $25k</option>
                <option value="25k-100k">$25k - $100k</option>
                <option value="over-100k">$100k+</option>
              </select>
            </div>
            <div className="pt-4">
              <button 
                type="submit" 
                className="w-full bg-accent text-white py-4 rounded font-bold uppercase text-xs tracking-widest hover:bg-black transition-all shadow-lg shadow-accent/20"
              >
                Submit Application
              </button>
            </div>
            <p className="text-[9px] text-center text-gray-400 mt-4 uppercase font-mono">
              Searchable. Accountable. Real. No Digital Ghosts.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactModal;
