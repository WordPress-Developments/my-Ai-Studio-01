
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Icon } from '@iconify/react';
import ScrambleText from './ScrambleText';

const BentoFeatures: React.FC = () => {
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (counterRef.current) {
      gsap.from(counterRef.current, {
        innerText: 0,
        duration: 2,
        ease: "power1.out",
        snap: { innerText: 0.1 },
        scrollTrigger: {
          trigger: counterRef.current,
          start: "top 85%",
          once: true
        },
        onUpdate: function() {
          if (counterRef.current) {
            const val = parseFloat(counterRef.current.innerText);
            counterRef.current.innerHTML = val.toFixed(1) + "x";
          }
        }
      });
    }

    gsap.utils.toArray('.glass-panel').forEach((panel: any, i) => {
      gsap.from(panel, {
        scrollTrigger: {
          trigger: panel,
          start: "top 90%"
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.05,
        ease: "power3.out"
      });
    });
  }, []);

  return (
    <section id="systems" className="skew-target py-32 px-6 relative z-20 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-black/10 pb-8">
          <div>
            <span className="text-accent font-mono text-xs tracking-widest block mb-2">/// THE ANTI-AGENCY</span>
            <h2 className="font-display font-bold text-black text-4xl md:text-5xl">
              <ScrambleText text="Uncommon Growth" />
            </h2>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end gap-2 mb-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-blink"></span>
              <span className="font-mono text-xs text-black">NO OUTSOURCING</span>
            </div>
            <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">
              Strategy by the Expert
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-6 h-auto md:h-[900px]">
          {/* Lead Map */}
          <div className="md:col-span-2 md:row-span-2 glass-panel spotlight-card rounded-xl overflow-hidden relative group bg-white">
            <div className="scan-line"></div>
            <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700 grayscale"></div>
            <div className="absolute top-6 right-6 border border-black/10 bg-white/80 backdrop-blur px-3 py-1 rounded text-[10px] font-mono text-accent font-bold">VERIFIED_REAL_LEADS</div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xs space-y-2">
              <div className="bg-white border border-gray-100 shadow-lg p-3 rounded flex items-center justify-between border-l-2 border-l-green-500 transform translate-x-4">
                <div className="flex gap-3 items-center">
                  <Icon icon="lucide:check-circle" className="text-green-500" />
                  <div className="text-[10px] font-mono">
                    <div className="text-black font-bold">New Deck Project</div>
                    <div className="text-gray-500">Composite - $45k Budget</div>
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">Just now</span>
              </div>
              <div className="bg-white border border-gray-100 shadow-lg p-3 rounded flex items-center justify-between border-l-2 border-l-green-500 transform -translate-x-2">
                <div className="flex gap-3 items-center">
                  <Icon icon="lucide:check-circle" className="text-green-500" />
                  <div className="text-[10px] font-mono">
                    <div className="text-black font-bold">Porch Extension</div>
                    <div className="text-gray-500">Ready to hire</div>
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">5m ago</span>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 p-8 z-10 w-full bg-gradient-to-t from-white via-white/80 to-transparent">
              <div className="w-10 h-10 bg-accent flex items-center justify-center mb-4 text-white font-bold rounded-sm">
                <Icon icon="lucide:crosshair" className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-black mb-2">Precision Targeting</h3>
              <p className="text-gray-600 text-sm max-w-sm">I don't sell you "potential." I deliver homeowners in your zip code who are actively looking for custom decks.</p>
            </div>
          </div>

          {/* ROI Stat */}
          <div className="md:col-span-1 md:row-span-1 glass-panel spotlight-card rounded-xl p-6 flex flex-col justify-between bg-white">
            <div className="flex justify-between items-start">
              <span className="font-mono text-[10px] text-gray-500 uppercase">Client Average</span>
              <Icon icon="lucide:trending-up" className="text-green-500 w-4 h-4" />
            </div>
            <div className="text-center py-2">
              <div ref={counterRef} className="text-4xl font-display font-bold text-black">14.2x</div>
              <div className="text-[10px] text-gray-500 mt-1">Verified ROAS</div>
            </div>
          </div>

          {/* Exclusive Leads */}
          <div className="md:col-span-1 md:row-span-1 glass-panel spotlight-card rounded-xl p-6 flex flex-col justify-between overflow-hidden bg-white">
            <div className="flex items-center gap-2 text-black mb-2">
              <Icon icon="lucide:lock" className="w-4 h-4" />
              <span className="font-display font-bold text-sm">True Exclusivity</span>
            </div>
            <div className="relative h-12 flex items-center justify-center">
              <div className="border border-green-500/30 bg-green-50 text-green-700 px-3 py-1 rounded text-xs font-mono tracking-wider font-bold">
                1 OWNER / LEAD
              </div>
            </div>
            <div className="text-[10px] text-gray-400 mt-2 text-center">
              Zero competition. I don't double sell.
            </div>
          </div>

          {/* Booking Velocity */}
          <div className="md:col-span-1 md:row-span-1 glass-panel spotlight-card rounded-xl p-6 flex flex-col justify-between bg-white">
            <div className="flex justify-between items-center mb-2">
              <span className="font-mono text-[10px] text-gray-500 uppercase">Growth</span>
              <Icon icon="lucide:calendar-check" className="text-black w-4 h-4" />
            </div>
            <div className="flex-grow flex items-center">
              <div className="w-full bg-gray-100 h-16 rounded flex items-end px-1 gap-1">
                <div className="w-1/5 bg-accent/20 h-[30%] rounded-sm"></div>
                <div className="w-1/5 bg-accent/40 h-[50%] rounded-sm"></div>
                <div className="w-1/5 bg-accent/60 h-[45%] rounded-sm"></div>
                <div className="w-1/5 bg-accent/80 h-[70%] rounded-sm"></div>
                <div className="w-1/5 bg-accent h-[90%] rounded-sm"></div>
              </div>
            </div>
            <div className="text-right text-[10px] text-black font-mono mt-2 font-bold">+124% MoM</div>
          </div>

          {/* Lead Scrubbing */}
          <div className="md:col-span-1 md:row-span-1 glass-panel spotlight-card rounded-xl p-6 relative overflow-hidden group bg-white">
            <div className="absolute inset-0 bg-red-50 z-0"></div>
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div className="flex justify-between items-start">
                <span className="font-display font-bold text-sm text-black">Spam Destruction</span>
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse-fast"></div>
              </div>
              <div className="font-mono text-[10px] text-red-800/70">
                <div>&gt; BLOCKING SOLICITORS...</div>
                <div>&gt; FILTERING TIRE KICKERS</div>
                <div>&gt; QUALITY: 99%</div>
              </div>
            </div>
          </div>

          {/* Speed to Lead */}
          <div className="md:col-span-2 md:row-span-1 glass-panel spotlight-card rounded-xl p-8 flex items-center justify-between bg-black group">
             <div>
                <h3 className="font-display font-bold text-xl text-white mb-2">Direct Hand-Holding</h3>
                <p className="text-gray-400 text-xs font-mono">I monitor your campaigns personally.</p>
             </div>
             <div className="flex flex-col gap-1.5 w-40">
                <div className="flex justify-between text-[8px] text-gray-500 font-mono mb-1">
                    <span>RESPONSE TIME</span>
                    <span>INSTANT</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-accent to-yellow-500 w-[100%] rounded-full"></div>
                </div>
             </div>
          </div>

          {/* Territory Map */}
          <div className="md:col-span-2 md:row-span-1 glass-panel spotlight-card rounded-xl p-6 relative overflow-hidden flex flex-col justify-center bg-white">
            <div className="absolute inset-0 dot-grid opacity-30"></div>
            <div className="flex justify-between items-center mb-2 z-10 absolute top-6 left-6 right-6">
              <span className="font-display font-bold text-black text-lg">Territory Domination</span>
              <span className="text-accent text-xs font-mono border border-accent/30 px-2 py-0.5 rounded bg-accent/5 font-bold">EXPANDING</span>
            </div>
            <div className="relative w-full h-full z-0 mt-8 opacity-60 flex items-center justify-center">
              <div className="absolute top-[30%] left-[20%] w-1.5 h-1.5 bg-black rounded-full animate-pulse shadow-[0_0_10px_black]"></div>
              <div className="absolute top-[40%] right-[30%] w-1.5 h-1.5 bg-black rounded-full animate-pulse delay-100 shadow-[0_0_10px_black]"></div>
              <div className="absolute top-[60%] left-[40%] w-1.5 h-1.5 bg-black rounded-full animate-pulse delay-200 shadow-[0_0_10px_black]"></div>
              <svg className="w-full h-full" style={{pointerEvents: 'none'}}>
                <circle cx="50%" cy="50%" r="80" stroke="rgba(0, 0, 0, 0.1)" strokeWidth="1" fill="none"></circle>
                <circle cx="50%" cy="50%" r="120" stroke="rgba(0, 0, 0, 0.05)" strokeWidth="1" fill="none"></circle>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BentoFeatures;
