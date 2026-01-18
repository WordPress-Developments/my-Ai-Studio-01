
import React from 'react';
import { Icon } from '@iconify/react';
import ScrambleText from './ScrambleText';

interface PricingProps {
  onApplyClick: () => void;
}

const Pricing: React.FC<PricingProps> = ({ onApplyClick }) => {
  return (
    <section id="pricing" className="skew-target py-32 px-6 bg-white relative z-20 border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-4xl text-black text-center mb-16">
          <ScrambleText text="Partner Access" />
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Starter */}
          <div className="border border-gray-200 p-8 rounded-2xl hover:bg-gray-50 transition-colors spotlight-card glass-panel bg-white">
            <div className="font-mono text-xs text-gray-500 mb-4 z-10 relative">/ ESTABLISHED</div>
            <div className="text-3xl font-bold text-black mb-6 z-10 relative">Access<span className="text-sm font-normal text-gray-400">/mo</span></div>
            <p className="text-xs text-gray-500 mb-6 font-mono z-10 relative">For decks builders ready to scale.</p>
            <ul className="space-y-4 text-sm text-gray-600 mb-8 font-mono z-10 relative">
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-black" /> Strategy by Me</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-black" /> 20 Exclusive Projects</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-black" /> Reputation Verification</li>
            </ul>
            <button onClick={onApplyClick} className="w-full py-3 border border-black/20 rounded font-bold uppercase text-xs tracking-wider text-black hover:bg-black hover:text-white transition-all z-10 relative">Apply Now</button>
          </div>

          {/* Growth */}
          <div className="border border-accent bg-black p-8 rounded-2xl relative transform md:-translate-y-4 shadow-[0_10px_40px_rgba(0,0,0,0.2)] spotlight-card">
            <div className="absolute top-0 right-0 bg-accent text-white text-[10px] font-bold px-3 py-1 uppercase rounded-bl-lg z-10">Most Common</div>
            <div className="font-mono text-xs text-accent mb-4 z-10 relative">/ MARKET LEADER</div>
            <div className="text-3xl font-bold text-white mb-6 z-10 relative">Partner<span className="text-sm font-normal text-gray-500">/mo</span></div>
            <p className="text-xs text-gray-400 mb-6 font-mono z-10 relative">Total domination of your territory.</p>
            <ul className="space-y-4 text-sm text-gray-300 mb-8 font-mono z-10 relative">
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-accent" /> Direct Access to Me</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-accent" /> Unlimited Volume</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-accent" /> "Trust Gap" Content</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-accent" /> Personal Cell Access</li>
            </ul>
            <button onClick={onApplyClick} className="w-full py-3 bg-accent text-white rounded font-bold uppercase text-xs tracking-wider hover:bg-white hover:text-black transition-all z-10 relative">Book Interview</button>
          </div>

          {/* Market Leader */}
          <div className="border border-gray-200 p-8 rounded-2xl hover:bg-gray-50 transition-colors spotlight-card glass-panel bg-white">
            <div className="font-mono text-xs text-gray-500 mb-4 z-10 relative">/ CATEGORY KING</div>
            <div className="text-3xl font-bold text-black mb-6 z-10 relative">Monopoly</div>
            <p className="text-xs text-gray-500 mb-6 font-mono z-10 relative">Multi-territory expansion.</p>
            <ul className="space-y-4 text-sm text-gray-600 mb-8 font-mono z-10 relative">
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-black" /> Full System Install</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-black" /> Sales Team Training</li>
              <li className="flex gap-3"><Icon icon="lucide:check" className="text-black" /> White Glove Service</li>
            </ul>
            <button onClick={onApplyClick} className="w-full py-3 border border-black/20 rounded font-bold uppercase text-xs tracking-wider text-black hover:bg-black hover:text-white transition-all z-10 relative">Contact Me</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
