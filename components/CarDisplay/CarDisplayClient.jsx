"use client";

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const brands = [
  { id: 'all', name: 'All Brands', logo: null },
  { id: 'rolls royce', name: 'Rolls Royce', logo: '/brands/rolls-royce.svg' },
  { id: 'lamborghini', name: 'Lamborghini', logo: '/brands/lamborghini.svg' },
  { id: 'ferrari', name: 'Ferrari', logo: '/brands/ferrari.svg' },
  { id: 'porsche', name: 'Porsche', logo: '/brands/porsche.svg' },
  { id: 'mclaren', name: 'McLaren', logo: '/brands/mclaren.svg' },
  { id: 'bentley', name: 'Bentley', logo: '/brands/bentley.svg' },
  { id: 'mercedes', name: 'Mercedes-AMG', logo: '/brands/mercedes.svg' },
  { id: 'audi', name: 'Audi', logo: '/brands/audi.svg' },
  { id: 'bmw', name: 'BMW', logo: '/brands/bmw.svg' },
  { id: 'range rover', name: 'Range Rover', logo: '/brands/range-rover.svg' },
  { id: 'aston martin', name: 'Aston Martin', logo: '/brands/aston-martin.svg' }
];

const CarDisplayClient = ({ cars }) => {
  const [selectedBrand, setSelectedBrand] = useState('all');
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  // Filter logic: match brand id to car name
  const filteredCars = cars.filter(car => {
    if (selectedBrand === 'all') return true;
    return car.name.toLowerCase().includes(selectedBrand);
  });

  return (
    <>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#ffcf2e] text-sm font-bold tracking-widest uppercase mb-4 block"
          >
            Elite Collection
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-7xl font-heading font-extrabold text-black uppercase tracking-tight"
          >
            Discover Our <span className="text-black/40">Fleet</span>
          </motion.h2>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex items-center justify-end w-full mb-1 pr-4 text-black/40">
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ repeat: Infinity, duration: 2, repeatType: "reverse" }}
            className="text-[9px] uppercase tracking-widest font-bold flex items-center gap-1.5"
          >
            Swipe Brands
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </motion.span>
        </div>

        {/* Brand Slider Container */}
        <div className="relative w-full flex items-center mb-12 md:mb-16 group">
          
          {/* Left Navigation Arrow */}
          <button 
            aria-label="Scroll left"
            onClick={scrollLeft}
            className="absolute left-0 z-20 w-12 h-12 flex items-center justify-center bg-white/60 backdrop-blur-md border border-black/10 text-black shadow-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#ffcf2e] -translate-x-4 md:-translate-x-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          {/* Slider */}
          <div 
            ref={sliderRef}
            className="flex w-full overflow-x-auto gap-4 py-4 px-4 scrollbar-hide snap-x snap-mandatory"
            style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          >
            {brands.map((brand, index) => {
              const isActive = selectedBrand === brand.id;
              return (
                <motion.button
                  key={brand.id}
                  onClick={() => setSelectedBrand(brand.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`
                    flex flex-col items-center justify-center min-w-[90px] md:min-w-[140px] h-24 md:h-32 rounded-2xl md:rounded-3xl border transition-all duration-300 snap-center
                    ${isActive 
                      ? 'bg-black/5 border-[#ffcf2e] shadow-[0_4px_20px_rgba(255,207,46,0.3)]' 
                      : 'bg-black/5 border-black/10 hover:bg-black/10 hover:border-black/20'
                    }
                  `}
                >
                  {brand.logo ? (
                    <div className={`w-8 h-8 md:w-12 md:h-12 mb-2 md:mb-3 relative ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                       <Image loading="lazy" src={brand.logo} alt={brand.name} fill sizes="48px" className="object-contain" />
                    </div>
                  ) : (
                    <div className={`w-8 h-8 md:w-12 md:h-12 mb-2 md:mb-3 flex items-center justify-center ${isActive ? 'text-black' : 'text-black/60'}`}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 md:w-8 md:h-8"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                    </div>
                  )}
                  <span className={`text-[8px] md:text-xs font-bold uppercase tracking-widest ${isActive ? 'text-black' : 'text-black/60'}`}>
                    {brand.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right Navigation Arrow */}
          <button 
            aria-label="Scroll right"
            onClick={scrollRight}
            className="absolute right-0 z-20 w-12 h-12 flex items-center justify-center bg-white/60 backdrop-blur-md border border-black/10 text-black shadow-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#ffcf2e] translate-x-4 md:translate-x-6"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCars.length > 0 ? (
              filteredCars.map((car, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={car.id}
                  className="group relative bg-white border border-black/10 rounded-3xl overflow-hidden flex flex-col hover:border-black/20 hover:shadow-xl transition-all duration-300"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-32 sm:h-48 md:h-64 overflow-hidden bg-zinc-50">
                    <Image loading="lazy" src={car.display || car.image}
                      alt={car.name}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="object-contain p-2 md:p-0 transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 md:opacity-100" />
                  </div>
                  
                  {/* Content */}
                  <div className="p-3 md:p-6 flex flex-col flex-grow">
                    <h3 className="text-sm sm:text-base md:text-2xl font-bold text-black mb-2 md:mb-4 font-heading uppercase tracking-wide truncate">
                      {car.name}
                    </h3>
                    
                    <div className="flex items-center justify-between border-y border-black/10 py-2 md:py-4 mb-3 md:mb-6">
                      <div className="flex flex-col">
                        <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-black/50 font-bold mb-0.5 md:mb-1">Power</span>
                        <span className="text-black font-bold text-xs md:text-base">{car.hp}</span>
                      </div>
                      <div className="w-[1px] h-6 md:h-8 bg-black/10" />
                      <div className="flex flex-col items-end">
                        <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-black/50 font-bold mb-0.5 md:mb-1">0-100 km/h</span>
                        <span className="text-black font-bold text-xs md:text-base">{car.zeroTo100}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mt-auto">
                      <div className="flex flex-col">
                        <span className="text-[8px] md:text-[10px] uppercase tracking-widest text-[#ffcf2e] font-bold mb-0.5 md:mb-1">Per Day</span>
                        <span className="text-sm md:text-xl font-bold text-black">{car.pricePerDay}</span>
                      </div>
                      <Link
                        href={`/bookacar/${car.id}`}
                        className="w-full md:w-auto px-4 py-2.5 md:px-6 md:py-3 bg-black text-white text-center font-bold uppercase tracking-widest text-[9px] md:text-xs rounded-full hover:bg-[#ffcf2e] hover:text-black transition-colors shadow-sm"
                      >
                        Reserve
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-20 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 mb-4 text-black/20">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/></svg>
                </div>
                <p className="text-black/60 text-lg">No vehicles currently available for this brand.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
    </>
  );
};

export default CarDisplayClient;
