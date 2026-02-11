import React from 'react';

export const ScrollingBanner: React.FC = () => {
  const items = [
    "STATEMENT OF ELEGANCE",
    "SIGNATURE SCENT",
    "AROMA INSPIRATION",
    "LUXURY EXPERIENCE"
  ];

  return (
    <div className="overflow-hidden bg-black py-4 border-y border-amber-500/30">
      <div className="flex space-x-16 animate-marquee whitespace-nowrap">
        {items.concat(items).map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="text-lg md:text-xl uppercase tracking-widest font-serif">
              {item}
            </span>
            <span className="mx-4 text-amber-500">×</span>
          </div>
        ))}
      </div>
    </div>
  );
};