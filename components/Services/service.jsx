"use client";

import React, { useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import ServiceScrollCanvas from './ServiceScrollCanvas';
import ServiceExperience from './ServiceExperience';
import { CAR_DATA } from '@/data/cars';

const Service = () => {
    const containerRef = useRef(null);
    const [activeCarId, setActiveCarId] = useState('porsche');

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const activeCar = CAR_DATA[activeCarId];

    return (
        <section id="services" ref={containerRef} className="h-[600vh] relative bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Tab Switcher */}
                <div className="absolute top-24 md:top-32 left-0 right-0 z-50 flex justify-center items-center pointer-events-auto px-6">
                    <div className="flex gap-2 p-1 bg-black/50 backdrop-blur-md rounded-full border border-zinc-800 shadow-2xl overflow-x-auto max-w-full">
                        {Object.values(CAR_DATA).map((car) => (
                            <button
                                key={car.id}
                                onClick={() => setActiveCarId(car.id)}
                                className={`px-4 py-1.5 md:px-6 md:py-2 rounded-full text-[10px] md:text-sm font-bold uppercase tracking-widest whitespace-nowrap transition-all duration-300 ${activeCarId === car.id
                                        ? 'bg-[#ffcf2e] text-black shadow-[0_0_15px_rgba(255,207,46,0.6)]'
                                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                                    }`}
                            >
                                {car.tabName}
                            </button>
                        ))}
                    </div>
                </div>

                <ServiceScrollCanvas scrollYProgress={scrollYProgress} folderPath={activeCar.folderPath} />
                <ServiceExperience scrollYProgress={scrollYProgress} carData={activeCar} />
            </div>
        </section>
    );
}

export default Service;