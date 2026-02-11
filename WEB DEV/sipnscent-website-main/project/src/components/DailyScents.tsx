import React, { useState } from 'react';
import { ProductCard } from './ProductCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const DailyScents: React.FC = () => {
  const products = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      title: 'PREMIUM PERFUME',
      rating: 5,
      price: 120000,
      category: 'EVERYDAY'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1895015/pexels-photo-1895015.jpeg',
      title: 'PERSONAL PERFUME',
      rating: 5,
      price: 160000,
      category: 'SIGNATURE'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/10108219/pexels-photo-10108219.jpeg',
      title: 'SPECIAL SCENT',
      rating: 4,
      price: 190000,
      category: 'OCCASION'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/21926651/pexels-photo-21926651.jpeg',
      title: 'LUXURY PERFUME',
      rating: 5,
      price: 200000,
      category: 'PREMIUM'
    },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const productsPerPage = 3;
  const totalPages = Math.ceil(products.length / productsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const currentProducts = products.slice(
    currentPage * productsPerPage,
    (currentPage + 1) * productsPerPage
  );

  return (
    <section className="py-20 bg-primary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif mb-4 text-center">SCENT FOR DAILY LIFE</h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-center">
          Elevate your everyday with fragrances crafted to complement every moment in your life. From morning freshness to evening sophistication, find your perfect companion.
        </p>
        
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {currentProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                image={product.image}
                title={product.title}
                rating={product.rating}
                price={product.price}
                category={product.category}
                index={index}
              />
            ))}
          </div>
          
          <div className="flex justify-center items-center mt-12 space-x-4">
            <button 
              onClick={prevPage}
              className="w-12 h-12 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex space-x-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentPage === index ? 'bg-amber-500 w-6' : 'bg-gray-600'
                  }`}
                  onClick={() => setCurrentPage(index)}
                />
              ))}
            </div>
            <button 
              onClick={nextPage}
              className="w-12 h-12 border border-gray-700 rounded-full flex items-center justify-center text-white hover:bg-amber-500 hover:text-black hover:border-amber-500 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};