import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

export const Promotion: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set end date to 7 days from now
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    
    const timer = setInterval(() => {
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        clearInterval(timer);
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-square overflow-hidden rounded-full max-w-md mx-auto">
            <img 
              src="https://images.pexels.com/photos/6945831/pexels-photo-6945831.jpeg" 
              alt="Seasonal Perfume Collection" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-4">
              GET 20% OFF IN<br />SEASONAL PRODUCT.
            </h2>
            
            <p className="text-xl font-light mb-6">SIP N SCENT (UNBOXED)</p>
            
            <div className="flex space-x-4 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">{timeLeft.days}</div>
                <div className="text-xs uppercase tracking-wider text-gray-400">Days</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">{timeLeft.hours}</div>
                <div className="text-xs uppercase tracking-wider text-gray-400">Hours</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">{timeLeft.minutes}</div>
                <div className="text-xs uppercase tracking-wider text-gray-400">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">{timeLeft.seconds}</div>
                <div className="text-xs uppercase tracking-wider text-gray-400">Seconds</div>
              </div>
            </div>
            
            <p className="text-gray-400 mb-8">
              Discover this rich special offer that presents premium fragrances at exceptional value. Limited-time promotion for our collection of sensory masterpieces.
            </p>
            
            <button className="flex items-center group">
              <span className="mr-2 text-amber-500 font-medium">BUY NOW</span>
              <ArrowRight className="text-amber-500 transform transition-transform group-hover:translate-x-2" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};