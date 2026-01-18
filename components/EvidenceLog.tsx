
import React from 'react';
import { Icon } from '@iconify/react';
import ScrambleText from './ScrambleText';

const EvidenceLog: React.FC = () => {
  return (
    <section id="evidence" className="skew-target py-24 bg-white border-t border-black/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-accent font-mono text-xs tracking-widest block mb-2">/// THE VAULT</span>
            <h2 className="font-display font-bold text-4xl text-black">
              <ScrambleText text="Verified Evidence" />
            </h2>
          </div>
          <p className="text-gray-500 font-mono text-xs uppercase tracking-widest text-right">
            Raw data logs from active partners.<br />No marketing fluff.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Chat Log */}
          <div className="glass-panel rounded-xl p-0 border border-gray-200 overflow-hidden group hover:shadow-xl transition-all duration-500 bg-white">
            <div className="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="font-mono text-[10px] uppercase font-bold text-gray-600">SMS_LOG_0124</span>
              </div>
              <Icon icon="lucide:message-square" className="text-gray-400 w-4 h-4" />
            </div>
            <div className="p-6 space-y-4 font-sans text-sm">
              <div className="flex flex-col items-end">
                <div className="bg-accent text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[85%] text-xs shadow-sm">
                  How did that walkthrough go with the Smith family?
                </div>
                <span className="text-[10px] text-gray-300 mt-1 font-mono">10:42 AM</span>
              </div>
              <div className="flex flex-col items-start">
                <div className="bg-gray-100 text-gray-800 px-4 py-2 rounded-2xl rounded-tl-sm max-w-[85%] text-xs">
                  Closed it. $65k composite. They said your ads were everywhere, didn't even call anyone else.
                </div>
                <span className="text-[10px] text-gray-400 mt-1 font-mono">10:45 AM</span>
              </div>
            </div>
          </div>

          {/* Audio Log */}
          <div className="glass-panel rounded-xl p-0 border border-gray-200 overflow-hidden group hover:shadow-xl transition-all duration-500 bg-white">
            <div className="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                <span className="font-mono text-[10px] uppercase font-bold text-gray-600">VOICEMAIL_TRANSCRIPT</span>
              </div>
              <Icon icon="lucide:mic" className="text-gray-400 w-4 h-4" />
            </div>
            <div className="p-6 flex flex-col justify-center h-48">
              <div className="flex items-center justify-center gap-1 h-8 mb-4">
                <div className="w-1 bg-black animate-equalizer h-full rounded-full" style={{animationDelay: '0.1s'}}></div>
                <div className="w-1 bg-black animate-equalizer h-full rounded-full" style={{animationDelay: '0.3s'}}></div>
                <div className="w-1 bg-black animate-equalizer h-full rounded-full" style={{animationDelay: '0.5s'}}></div>
                <div className="w-1 bg-accent animate-equalizer h-full rounded-full" style={{animationDelay: '0.2s'}}></div>
                <div className="w-1 bg-black animate-equalizer h-full rounded-full" style={{animationDelay: '0.4s'}}></div>
                <div className="w-1 bg-black animate-equalizer h-full rounded-full" style={{animationDelay: '0.1s'}}></div>
              </div>
              <p className="text-xs text-gray-600 italic text-center leading-relaxed">
                "Hey man, just wanted to say thanks. I was skeptical about 'exclusive' leads but these people are actually waiting for my call. Just booked out June."
              </p>
              <div className="text-center mt-4">
                <span className="text-[10px] font-mono border border-gray-200 px-2 py-1 rounded bg-white">Austin, TX Partner</span>
              </div>
            </div>
          </div>

          {/* System Alert */}
          <div className="glass-panel rounded-xl p-0 border border-gray-200 overflow-hidden group hover:shadow-xl transition-all duration-500 bg-white">
            <div className="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="font-mono text-[10px] uppercase font-bold text-gray-600">CAPACITY_ALERT</span>
              </div>
              <Icon icon="lucide:alert-circle" className="text-gray-400 w-4 h-4" />
            </div>
            <div className="p-6 flex flex-col items-center justify-center h-48 bg-white relative overflow-hidden">
                 <svg className="absolute bottom-0 left-0 right-0 w-full h-20 opacity-10" viewBox="0 0 100 20" preserveAspectRatio="none">
                     <path d="M0,20 L0,10 L20,15 L40,5 L60,12 L80,2 L100,0 L100,20 Z" fill="black"></path>
                 </svg>
                 <div className="bg-red-50 text-red-600 border border-red-100 px-4 py-3 rounded text-xs font-mono mb-2 text-center z-10">
                     <span className="font-bold block mb-1">SYSTEM WARNING</span>
                     Lead Volume Exceeds Setup
                 </div>
                 <p className="text-xs text-gray-500 text-center max-w-[200px] z-10">
                     Partner requested campaign pause due to inability to quote new projects fast enough.
                 </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvidenceLog;
