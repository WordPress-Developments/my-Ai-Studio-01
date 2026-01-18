
import React from 'react';
import { useMagnetic } from '../hooks/useMagnetic';
import ScrambleText from './ScrambleText';
import { Icon } from '@iconify/react';

interface HeroProps {
  onWorkWithMeClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onWorkWithMeClick }) => {
  const magneticWork = useMagnetic();
  const magneticVerify = useMagnetic();

  return (
    <section className="skew-target relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)] z-0"></div>

      <div className="relative z-20 text-center max-w-5xl px-6">
        <div className="inline-flex items-center gap-3 border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full mb-8 backdrop-blur-sm">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
          <span className="font-mono text-[10px] text-accent tracking-widest uppercase font-semibold">Deck Builder Capacity: 2 Spots Left</span>
        </div>
        
        <h1 className="font-display font-bold text-6xl md:text-9xl tracking-tighter mb-6 leading-[0.9] text-black">
          <ScrambleText text="MARKET" /> <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-600 to-gray-400">
            <ScrambleText text="OF ONE" />
          </span>
        </h1>
        
        <p className="text-gray-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-10 font-light">
          I don't outsource. I don't guess. I don't use virtual assistants. <br className="hidden md:block" />
          You work directly with the expert to build the revenue infrastructure that <span className="text-black font-semibold">destroys bad results</span> and scales your deck operation.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            {...magneticWork}
            onClick={onWorkWithMeClick}
            className="bg-accent text-white px-8 py-4 font-bold text-sm uppercase tracking-widest hover:bg-black transition-all w-full sm:w-auto shadow-lg shadow-accent/20"
          >
            Work With Me
          </button>
          <button 
            {...magneticVerify}
            className="px-8 py-4 border border-black/10 text-black bg-white font-bold text-sm uppercase tracking-widest hover:bg-gray-50 transition-all w-full sm:w-auto shadow-sm"
          >
            Verify My Reputation
          </button>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <Icon icon="lucide:youtube" className="w-4 h-4 text-black" />
            <span className="text-xs font-mono text-gray-500">REAL INTERVIEWS</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon icon="lucide:search" className="w-4 h-4 text-black" />
            <span className="text-xs font-mono text-gray-500">FULLY SEARCHABLE</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon icon="lucide:shield-check" className="w-4 h-4 text-black" />
            <span className="text-xs font-mono text-gray-500">100+ CONTRACTORS</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
