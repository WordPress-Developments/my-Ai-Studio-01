
import React from 'react';

const ITEMS = [
  "NO DIGITAL GHOSTS",
  "100% INTEGRITY",
  "UNCOMMON RESULTS",
  "NO JUNIOR BUYERS",
  "DIRECT ACCESS"
];

const Marquee: React.FC = () => {
  return (
    <div className="border-y border-black/5 bg-white py-8 relative z-20 overflow-hidden marquee-mask w-full">
      <div className="flex whitespace-nowrap animate-marquee w-[max-content]">
        {[1, 2, 3].map((set) => (
          <div key={set} className="flex gap-16 px-10 items-center">
            {ITEMS.map((item, i) => (
              <span key={i} className="font-display font-bold text-2xl text-gray-300 hover:text-black transition-colors cursor-default">
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
