import React from 'react';
import { BOOKING_CARS } from '@/data/cars';
import CarDisplayClient from './CarDisplayClient';

const CarDisplay = () => {
  return (
    <section className="relative w-full py-24 bg-white overflow-hidden flex flex-col items-center">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-[#ffcf2e]/30 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <CarDisplayClient cars={BOOKING_CARS} />
      </div>
      
      {/* Hide default scrollbar css */}
      <style dangerouslySetInnerHTML={{__html: `
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
      `}} />
    </section>
  );
};

export default CarDisplay;