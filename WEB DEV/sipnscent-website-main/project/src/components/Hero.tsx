import React, { useEffect, useState } from 'react';

export const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[80vh] md:min-h-screen bg-primary overflow-hidden pt-20 px-6 md:px-10">
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
        <div className="max-w-3xl relative z-10">
          <h1 className={`text-5xl sm:text-7xl md:text-[8rem] lg:text-[11rem] md:whitespace-nowrap font-serif tracking-[0.2em] mb-8 md:mb-12 text-white leading-none transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            SIP N SCENT
          </h1>
          
          <p className={`text-white-300 text-sm sm:text-base md:text-lg max-w-prose md:max-w-lg mb-8 md:mb-12 transition-all duration-1000 delay-300 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            A fragrance is a smell, usually a pleasant or sweet smell, often perfumes are called fragrances. if you like the fragrance.
          </p>
          
          <a
            href="http://shopee.co.id/sipnscent"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block border-2 border-white text-white px-8 sm:px-10 md:px-12 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300 uppercase text-sm tracking-[0.2em] mb-16 md:mb-24 hover:scale-105 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            } transition-all duration-1000 delay-500 ease-out`}
          >
            SHOP NOW
          </a>

        </div>

        <div className={`block z-30 md:absolute md:right-[13%] md:top-1/2 md:-translate-y-1/2 w-full md:w-[1000px] max-w-[340px] sm:max-w-[480px] md:max-w-none mx-auto mt-8 sm:mt-12 transition-all duration-1000 delay-700 ease-out ${
          isLoaded ? 'opacity-100 translate-y-0 md:translate-x-0' : 'opacity-0 translate-y-8 md:translate-x-8'
        }`}>
          <img 
            src="/images/perfume-main.png" 
            alt="Our Perfume" 
            className="w-full h-auto"
          />
        </div>

        {/* Add decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] md:w-[140%] h-[180%] md:h-[140%] bg-gradient-radial from-amber-900/20 via-black/0 to-black/0 blur-3xl opacity-50" />
      </div>
    </section>
  );
};