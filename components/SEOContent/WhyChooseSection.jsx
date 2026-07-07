import React from 'react';
import { seoWhyChoose } from '@/data/seoData';

const WhyChooseSection = () => {
    return (
        <div className="space-y-6">
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-black">
                {seoWhyChoose.title} <span className="text-[#ffcf2e]">{seoWhyChoose.highlight}</span>
            </h2>
            <ul className="list-disc pl-6 space-y-4 text-lg">
                {seoWhyChoose.list.map((item, idx) => (
                    <li key={idx}>
                        <strong className="text-black">{item.strong}</strong> {item.text}
                    </li>
                ))}
            </ul>
            <p className="text-lg leading-relaxed">
                {seoWhyChoose.outro}
            </p>
        </div>
    );
};

export default WhyChooseSection;
