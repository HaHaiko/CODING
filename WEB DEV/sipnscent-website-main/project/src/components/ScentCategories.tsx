import React from 'react';

export const ScentCategories: React.FC = () => {
  const categories = [
    { name: 'FRESH', key: 'fresh' },
    { name: 'ORIENTAL', key: 'oriental' },
    { name: 'EARTHY / WOODY', key: 'earthy' },
    { name: 'FLORAL', key: 'floral' },
    { name: 'FRUITY / CITRUS', key: 'fruity' },
  ];

  return (
    <section className="relative py-20 bg-black">
      {/* Background image with opacity and click-through */}
      <div
        className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3059609/pexels-photo-3059609.jpeg')] bg-cover bg-center bg-no-repeat opacity-30 pointer-events-none"
      ></div>
    
      {/* Foreground content */}
      <div className="relative z-10 container mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-serif mb-12 text-white">SHOP BY SCENT TYPE</h2>
    
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col space-y-8 items-center">
            {categories.map((category) => (
              <a
                key={category.key}
                href="#"
                className="font-serif text-2xl md:text-3xl text-white hover:text-amber-500 transition-colors duration-300 text-center"
              >
                {category.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};