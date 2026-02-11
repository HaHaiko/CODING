import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, User, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="/images/logo.png" 
              alt="Sip N Scent Logo" 
              className="h-12 w-auto hover:scale-105 transition-transform duration-300" 
            />
          </div>
          
          <nav className={`
            fixed md:relative top-[72px] md:top-0 left-0 w-full md:w-auto
            ${isMenuOpen ? 'block' : 'hidden'} md:block
            bg-primary/90 md:bg-transparent
            p-4 md:p-0
            backdrop-blur-md md:backdrop-blur-none
          `}>
            <div className="flex flex-col md:flex-row md:space-x-8 space-y-4 md:space-y-0">
              {['FRAGRANCES', 'SHOP', 'DISCOVER', 'ABOUT'].map((item, index) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-sm tracking-wider hover:text-amber-500 transition-all duration-300 text-center md:text-left hover:scale-105"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
          
          <div className="flex items-center space-x-4 sm:space-x-6">
            <a
                href="http://shopee.co.id/sipnscent"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-500 transition-colors relative"
              >
              <Search size={20} />
            </a>
            <a
              href="http://shopee.co.id/sipnscent"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-500 transition-colors relative"
            >
              <ShoppingBag size={20} />
            </a>
            <button 
              className="md:hidden hover:text-amber-500 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};