
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Icon } from '@iconify/react';

const ProcessSection: React.FC = () => {
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!stepsRef.current) return;
    const stepItems = stepsRef.current.querySelectorAll('.step-item');
    stepItems.forEach((item: any) => {
      gsap.to(item, {
        scrollTrigger: {
          trigger: item,
          start: "top 70%", 
          end: "bottom center",
          onEnter: () => gsap.to(item, { opacity: 1, duration: 0.5 }),
          onLeave: () => gsap.to(item, { opacity: 0.3, duration: 0.5 }),
          onEnterBack: () => gsap.to(item, { opacity: 1, duration: 0.5 }),
          onLeaveBack: () => gsap.to(item, { opacity: 0.3, duration: 0.5 }),
        }
      });
    });
  }, []);

  return (
    <section id="process" className="py-24 bg-[#fafafa] relative z-20 border-t border-black/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative">
          
          {/* Left Column: Sticky Visual */}
          <div className="order-2 lg:order-1 relative">
            <div className="sticky top-24 w-full aspect-square max-h-[60vh] bg-white border border-gray-200 rounded-2xl overflow-hidden flex items-center justify-center p-10 group shadow-2xl">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              
              <div className="relative w-40 h-40 border border-accent rounded-full flex items-center justify-center z-10 shadow-[0_0_50px_rgba(255,77,0,0.2)] bg-white/50 backdrop-blur-sm">
                <div className="w-32 h-32 bg-accent/10 rounded-full animate-pulse"></div>
                <div className="absolute text-black font-mono text-xs tracking-widest text-center font-bold">
                  THE<br />SYSTEM
                </div>
              </div>

              <div className="absolute w-[70%] h-[70%] border border-black/5 rounded-full animate-spin-slow">
                <div className="w-12 h-12 bg-white border border-gray-200 shadow-md rounded-full absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <Icon icon="lucide:crown" className="text-black" />
                </div>
              </div>
              <div className="absolute w-[90%] h-[90%] border border-black/5 rounded-full animate-reverse-spin">
                <div className="w-10 h-10 bg-accent rounded-full absolute -top-5 left-1/2 -translate-x-1/2 flex items-center justify-center text-white">
                  <Icon icon="lucide:dollar-sign" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Scrollable Text Steps */}
          <div ref={stepsRef} className="order-1 lg:order-2 py-20 pb-0">
            <span className="text-accent font-mono text-xs tracking-widest block mb-10">/// THE PIPELINE</span>
            
            <div className="step-item mb-48 opacity-30 transition-opacity duration-500">
              <h3 className="text-4xl font-display font-bold mb-4 text-black">01. Brainwashing Content</h3>
              <p className="text-xl text-gray-600 leading-relaxed font-light">
                We don't just run ads. We create a content ecosystem that positions you as the ONLY option in your market. We systematically manufacture trust before they even call.
              </p>
            </div>

            <div className="step-item mb-48 opacity-30 transition-opacity duration-500">
              <h3 className="text-4xl font-display font-bold mb-4 text-black">02. The Trust Gap</h3>
              <p className="text-xl text-gray-600 leading-relaxed font-light">
                While your competitors are chasing cheap leads, we target the "1%ers" – homeowners looking for experts. We bridge the gap between their need and your expertise.
              </p>
            </div>

            <div className="step-item opacity-30 transition-opacity duration-500">
              <h3 className="text-4xl font-display font-bold mb-4 text-black">03. Handled By Me</h3>
              <p className="text-xl text-gray-600 leading-relaxed font-light">
                No junior media buyers. No VAs. I oversee the machine that feeds your business. You get uncommon dedication for uncommon results.
              </p>
            </div>
            
            <div className="h-40"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
