import React from 'react';
import { seoFleetCategories } from '@/data/seoData';

const FleetCategoriesSection = () => {
    return (
        <div className="space-y-8">
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-[#ffcf2e]">
                Our Exclusive Fleet Categories
            </h2>
            
            {seoFleetCategories.map((category, idx) => (
                <div key={idx} className="space-y-4">
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-black uppercase">{category.title}</h3>
                    {category.description.map((p, pIdx) => (
                        <p key={pIdx} className="text-lg leading-relaxed">{p}</p>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default FleetCategoriesSection;
