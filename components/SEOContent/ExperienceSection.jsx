import React from 'react';
import { seoExperience } from '@/data/seoData';

const ExperienceSection = () => {
    return (
        <div className="space-y-6">
            <h2 className="font-heading text-2xl md:text-4xl font-bold uppercase tracking-tight text-black">
                {seoExperience.title}
            </h2>
            {seoExperience.description.map((p, idx) => (
                <p key={idx} className="text-lg leading-relaxed">{p}</p>
            ))}
        </div>
    );
};

export default ExperienceSection;
