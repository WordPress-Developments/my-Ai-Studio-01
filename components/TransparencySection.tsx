
import React from 'react';
import ScrambleText from './ScrambleText';

const TransparencySection: React.FC = () => {
  return (
    <section id="results" className="skew-target py-24 bg-white border-t border-black/5 relative z-20">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-accent font-mono text-xs tracking-widest block mb-4">/// NO BLACK BOXES</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6 text-black">
            <ScrambleText text="Total Transparency" />
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Those "other guys" hide behind digital smoke screens. They promise the world and deliver a bill. I build systems you can see, touch, and verify. <br /><br />
            This isn't copy-paste marketing. This is custom engineering for the 1% of deck builders who are serious about scaling.
          </p>
          <div className="space-y-6">
            <div className="group flex gap-4 p-4 border border-transparent hover:border-black/5 rounded-lg transition-all cursor-pointer bg-gray-50">
              <div className="font-mono text-gray-400 text-sm group-hover:text-accent font-bold">01</div>
              <div>
                <h4 className="font-bold text-black">Built By The Expert</h4>
                <p className="text-sm text-gray-500">I don't hand you off to a $3/hr VA.</p>
              </div>
            </div>
            <div className="group flex gap-4 p-4 border border-transparent hover:border-black/5 rounded-lg transition-all cursor-pointer bg-gray-50">
              <div className="font-mono text-gray-400 text-sm group-hover:text-accent font-bold">02</div>
              <div>
                <h4 className="font-bold text-black">Guaranteed Integrity</h4>
                <p className="text-sm text-gray-500">I take responsibility. I fix problems. I deliver.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-accent to-orange-300 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative bg-white border border-gray-200 rounded-lg p-6 font-mono text-sm shadow-xl overflow-hidden min-h-[300px]">
            <div className="flex gap-2 mb-6 border-b border-gray-100 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="text-gray-800">
              <span className="text-purple-600 font-bold">function</span> <span className="text-blue-600">Scale_Operation</span>(partner):<br />
              &nbsp;&nbsp;<span className="text-gray-400 italic"># Only working with established businesses</span><br />
              &nbsp;&nbsp;<span className="text-purple-600 font-bold">if</span> partner.is_expert <span className="text-purple-600 font-bold">and</span> partner.integrity:<br />
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-gray-400 italic"># 1. Direct implementation by Me</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;Launch_Campaigns(<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;strategy=<span className="text-green-600">"UNCOMMON_RESULTS"</span>,<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;manager=<span className="text-green-600">"ME_DIRECTLY"</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;)<br />
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-gray-400 italic"># 2. Bridge the Trust Gap</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;Build_Authority(status=<span className="text-green-600">"MARKET_LEADER"</span>)<br />
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-600 font-bold">return</span> <span className="text-green-600">"DOMINATION_MODE"</span>
            </div>
            <div className="mt-2 text-accent animate-pulse font-bold">_</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransparencySection;
