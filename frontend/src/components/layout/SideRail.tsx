import React from 'react';

export interface SlideMeta {
    id: string;
    label: string;
    navGroup: string;
}

interface SideRailProps {
    slides: SlideMeta[];
    activeSlideId: string;
    onSelect: (id: string) => void;
}

export const SideRail: React.FC<SideRailProps> = ({ slides, activeSlideId, onSelect }) => {
    const activeIndex = Math.max(
        0,
        slides.findIndex((s) => s.id === activeSlideId)
    );

    return (
        <aside
            aria-label="Slide navigation"
            className="fixed right-5 md:right-8 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-4 mix-blend-difference text-white"
        >
            <span className="font-mono text-[11px] tracking-widest">
                {String(activeIndex + 1).padStart(2, '0')}
            </span>

            <div className="flex flex-col items-center gap-2.5">
                {slides.map((slide) => {
                    const isActive = slide.id === activeSlideId;
                    return (
                        <button
                            key={slide.id}
                            onClick={() => onSelect(slide.id)}
                            title={slide.label}
                            aria-label={`Go to ${slide.label}`}
                            className={`transition-all duration-300 rounded-full cursor-pointer ${isActive
                                    ? 'w-2 h-7 bg-white'
                                    : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/80'
                                }`}
                        />
                    );
                })}
            </div>

            <span className="font-mono text-[11px] tracking-widest opacity-60">
                {String(slides.length).padStart(2, '0')}
            </span>
        </aside>
    );
};