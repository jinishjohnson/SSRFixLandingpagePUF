import React from 'react';
import { seoIntro } from '@/data/seoData';

const IntroSection = () => {
    return (
        <div className="space-y-6">
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-black">
                {seoIntro.title} <span className="text-[#ffcf2e]">{seoIntro.highlight}</span>
            </h2>
            {seoIntro.description.map((p, idx) => (
                <p key={idx} className="text-lg leading-relaxed">{p}</p>
            ))}
        </div>
    );
};

export default IntroSection;
