import React, { useEffect, useState, useRef } from 'react';
import { Star } from 'lucide-react';

interface ProductCardProps {
  image: string;
  title: string;
  rating: number;
  price: number;
  category?: string;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  image, 
  title, 
  rating, 
  price, 
  category,
  index = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className={`group cursor-pointer text-center transition-all duration-700 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="relative overflow-hidden mb-4">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button className="bg-amber-500 text-black px-6 py-3 text-sm uppercase tracking-wider transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300">
            Add to Cart
          </button>
        </div>
      </div>
      
      {category && (
        <p className="text-xs uppercase tracking-wider text-amber-500 mb-2">
          {category}
        </p>
      )}
      
      <h3 className="text-lg font-serif mb-3">{title}</h3>
      
      <div className="flex items-center justify-center mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={`${i < rating ? 'fill-amber-500 text-amber-500' : 'text-gray-600'}`}
          />
        ))}
      </div>
      
      <p className="text-amber-500 font-medium">IDR {price.toLocaleString('id-ID')}</p>
    </div>
  );
};