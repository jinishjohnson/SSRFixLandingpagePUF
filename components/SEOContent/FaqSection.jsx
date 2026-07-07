"use client";
import React, { useState } from 'react';
import { seoFaqs } from '@/data/seoData';
import { motion, AnimatePresence } from 'framer-motion';

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFaq = (idx) => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    return (
        <section className="relative w-full bg-white py-24 px-4 md:px-8 overflow-hidden">
            <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="max-w-4xl mx-auto bg-white rounded-3xl border border-zinc-200 shadow-[0_10px_40px_rgba(0,0,0,0.05)] p-6 md:p-12"
            >
                <div className="text-center mb-12">
                    <h2 className="font-heading text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-black mb-4">
                        Frequently Asked <span className="text-[#ffcf2e]">Questions</span>
                    </h2>
                    <p className="text-zinc-500 font-medium text-sm md:text-base">
                        Everything you need to know about our luxury car rental service.
                    </p>
                </div>
            
                <div className="space-y-4">
                {seoFaqs.map((faq, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                        <div key={idx} className={`bg-zinc-50 rounded-2xl border transition-all duration-300 overflow-hidden ${isOpen ? 'border-[#ffcf2e] shadow-lg' : 'border-zinc-200 shadow-sm hover:shadow-md'}`}>
                            <button 
                                onClick={() => toggleFaq(idx)}
                                className="w-full text-left p-4 md:p-6 flex justify-between items-center focus:outline-none"
                            >
                                <h4 className={`text-base md:text-xl font-bold pr-4 transition-colors ${isOpen ? 'text-black' : 'text-black'}`}>
                                    {faq.question}
                                </h4>
                                <motion.div
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="ml-4 flex-shrink-0"
                                >
                                    <svg className={`w-6 h-6 transition-colors ${isOpen ? 'text-[#ffcf2e]' : 'text-zinc-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </motion.div>
                            </button>
                            
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                    >
                                        <div className="p-4 md:p-6 pt-0 md:pt-0 border-t border-zinc-100">
                                            {faq.answerType === "list" ? (
                                                <div className="text-sm md:text-lg space-y-2 text-zinc-600 mt-4">
                                                    <p>{faq.answerIntro}</p>
                                                    <ul className="list-disc pl-6 space-y-1">
                                                        {faq.list.map((listItem, lIdx) => (
                                                            <li key={lIdx}>{listItem}</li>
                                                        ))}
                                                    </ul>
                                                    <p>{faq.answerOutro}</p>
                                                </div>
                                            ) : (
                                                <p className="text-sm md:text-lg text-zinc-600 mt-4">
                                                    {faq.answer}
                                                </p>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
            </motion.div>
        </section>
    );
};

export default FaqSection;
