import React from 'react';
import { Instagram } from 'lucide-react';

export const SocialGallery: React.FC = () => {
  const images = [
    'https://images.pexels.com/photos/18462572/pexels-photo-18462572.jpeg',
    'https://images.pexels.com/photos/8128069/pexels-photo-8128069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    'https://images.pexels.com/photos/9202888/pexels-photo-9202888.jpeg',
    'https://images.pexels.com/photos/13956932/pexels-photo-13956932.jpeg',
    'https://images.pexels.com/photos/12456272/pexels-photo-12456272.jpeg',
  ];

  return (
    <section className="py-12 sm:py-20 bg-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-8 sm:mb-12 text-center">
          FOLLOW ON @SIPNSCENT
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4">
          {images.map((image, index) => (
            <a 
              key={index} 
              href="https://www.instagram.com/sipnscent.official/" 
              className="block aspect-square relative group overflow-hidden"
            >
              <img 
                src={image} 
                alt={`Instagram post ${index + 1}`} 
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram size={24} className="text-white" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};