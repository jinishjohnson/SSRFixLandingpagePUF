import React from 'react';
import { seoFlexibleBooking } from '@/data/seoData';

const FlexibleBookingSection = () => {
    return (
        <div className="space-y-8">
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[#ffcf2e]">
                Flexible Booking & Long-Term Fleet Options
            </h2>
            
            {seoFlexibleBooking.map((section, idx) => (
                <div key={idx} className="space-y-4">
                    <h3 
                        className="font-heading text-xl md:text-2xl font-bold text-black uppercase" 
                        dir={section.dir || "ltr"}
                    >
                        {section.title}
                    </h3>
                    {section.description.map((p, pIdx) => (
                        <p 
                            key={pIdx} 
                            className="text-lg leading-relaxed" 
                            dir={section.dir || "ltr"}
                        >
                            {p}
                        </p>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default FlexibleBookingSection;
