import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
    onExplore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore }) => {
    return (
        <section id="hero" className="snap-slide grid grid-cols-1 md:grid-cols-2">
            {/* Left 50%: Pure White Surface */}
            <div className="bg-white text-zinc-950 flex flex-col justify-end p-8 md:p-16">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
                    01 / PORTFOLIO 2026
                </p>
                <p className="max-w-sm text-sm md:text-base text-zinc-700 leading-relaxed">
                    Full-stack developer & product engineer crafting interactive web systems,
                    AI workflows, and industrial software.
                </p>
            </div>

            {/* Right 50%: Matte Black Surface */}
            <div className="bg-zinc-950 text-white flex flex-col justify-end items-start md:items-end p-8 md:p-16">
                <button
                    onClick={onExplore}
                    className="group flex items-center gap-3 font-mono text-xs tracking-widest uppercase border border-zinc-700 px-5 py-3 rounded-full hover:border-white transition-colors cursor-pointer"
                >
                    <span>SCROLL TO EXPLORE</span>
                    <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </button>
            </div>

            {/* Straddling Center Headline (Inverted automatically via mix-blend-difference) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4 mix-blend-difference text-white">
                <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase text-center leading-none select-none">
                    PRODUCT
                    <br />
                    ENGINEER
                </h1>
            </div>
        </section>
    );
};