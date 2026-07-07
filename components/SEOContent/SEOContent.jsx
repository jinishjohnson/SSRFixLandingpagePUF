import React from 'react';
import IntroSection from './IntroSection';
import ExperienceSection from './ExperienceSection';
import TopServiceSection from './TopServiceSection';
import FleetCategoriesSection from './FleetCategoriesSection';
import FlexibleBookingSection from './FlexibleBookingSection';
import WhyChooseSection from './WhyChooseSection';
// import FaqSection from './FaqSection';

const SEOContent = () => {
    return (
        <section className="w-full bg-white text-zinc-600 py-16 md:py-24 px-6 border-t border-zinc-200">
            <div className="max-w-5xl mx-auto space-y-16">
                <IntroSection />
                <ExperienceSection />
                <TopServiceSection />
                <FleetCategoriesSection />
                <FlexibleBookingSection />
                <WhyChooseSection />
                {/* <FaqSection /> */}
            </div>
        </section>
    );
};

export default SEOContent;
