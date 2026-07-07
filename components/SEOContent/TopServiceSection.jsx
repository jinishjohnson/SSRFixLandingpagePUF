import React from 'react';
import { seoTopService } from '@/data/seoData';

const TopServiceSection = () => {
    return (
        <div className="space-y-6">
            <h2 className="font-heading text-2xl md:text-4xl font-bold uppercase tracking-tight text-black">
                {seoTopService.title}
            </h2>
            {seoTopService.description.map((p, idx) => (
                <p key={idx} className="text-lg leading-relaxed">{p}</p>
            ))}
        </div>
    );
};

export default TopServiceSection;
