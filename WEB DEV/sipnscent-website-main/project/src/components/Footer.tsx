import React from 'react';
import { ShoppingBag, Music2, Instagram} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-12 sm:pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
          <div>
            <h3 className="text-xl font-serif mb-6 text-amber-500">SIP N SCENT</h3>
            <p className="text-gray-400 mb-6">
              Unique elements born of the perfuming craft combine to create a fragrance of rare distinction.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.tiktok.com/@sipnscent" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Music2 size={20} />
              </a>
              <a href="https://www.instagram.com/sipnscent.official/" className="text-gray-400 hover:text-amber-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="http://shopee.co.id/sipnscent" className="text-gray-400 hover:text-amber-500 transition-colors">
                <ShoppingBag size={20} />
              </a>
            </div>
          </div>
          
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-medium mb-6">LOCATION</h3>
            <address className="text-gray-400 not-italic">
              <p className="mb-3">Jakarta</p>
              <p className="mb-3">Indonesia</p>
            </address>
          </div>
          
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-medium mb-6">CONTACT</h3>
            <p className="text-gray-400 mb-3">
              <a href="mailto:info@sipnscent.com" className="hover:text-amber-500 transition-colors">
                sipnscent.official@gmail.com
              </a>
            </p>
            <p className="text-gray-400">
              <a href="tel:+6282114861278" className="hover:text-amber-500 transition-colors">
                +62 821-1486-1278
              </a>
            </p>
          </div>
          
          <div className="text-center sm:text-left">
            <h3 className="text-lg font-medium mb-6">FOLLOW US</h3>
            <p className="text-gray-400 mb-3">
              <a href="https://www.tiktok.com/@sipnscent" className="hover:text-amber-500 transition-colors">
                TikTok
              </a>
            </p>
            <p className="text-gray-400 mb-3">
              <a href="https://www.instagram.com/sipnscent.official/" className="hover:text-amber-500 transition-colors">
                Instagram
              </a>
            </p>
            <p className="text-gray-400 mb-3">
              <a href="http://shopee.co.id/sipnscent" className="hover:text-amber-500 transition-colors">
                Shopee
              </a>
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 flex flex-col items-center space-y-4 sm:space-y-0 sm:flex-row sm:justify-between">
          <div className="text-3xl sm:text-4xl md:text-5xl font-serif text-amber-500">
            SIP N SCENT
          </div>
          
          <div className="flex flex-col sm:flex-row text-sm text-gray-500 space-y-2 sm:space-y-0 sm:space-x-6 text-center sm:text-left">
            <p>© {new Date().getFullYear()} SIP N SCENT All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  );
};