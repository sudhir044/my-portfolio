import React from 'react';
import type { ExperienceItem } from '../types/portfolio';

interface ExperienceSectionProps {
    items: ExperienceItem[];
}

const CORE_SKILLS = [
    'C / C++ (DSA & STL)',
    'TypeScript & React',
    'Next.js & Tailwind CSS',
    'Node.js & Express',
    'Python & FastAPI',
    'Figma & Adobe Illustrator',
    'Siemens NX CAD',
    'Git & REST APIs',
];

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ items }) => {
    return (
        <section id="experience" className="snap-slide grid grid-cols-1 md:grid-cols-2">
            {/* Left 50%: White Surface — Experience Timeline */}
            <div className="bg-white text-zinc-950 flex flex-col justify-center p-8 md:p-16 pt-24 overflow-y-auto">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
                    TRACK RECORD
                </p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase mb-8">
                    EXPERIENCE
                </h2>

                <div className="space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="border-l-2 border-zinc-950 pl-5">
                            <span className="font-mono text-xs text-zinc-500">{item.period}</span>
                            <h3 className="text-lg font-bold mt-0.5">{item.role}</h3>
                            <p className="font-mono text-xs text-zinc-600 mb-2">
                                {item.organization} • {item.location}
                            </p>
                            <ul className="space-y-1 text-sm text-zinc-700 list-disc list-inside">
                                {item.highlights.map((point, idx) => (
                                    <li key={idx}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right 50%: Black Surface — Technical Stack */}
            <div className="bg-zinc-950 text-white flex flex-col justify-center p-8 md:p-16 pt-24">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
                    CAPABILITIES
                </p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase mb-8">
                    TECH STACK
                </h2>

                <div className="grid grid-cols-2 gap-3 max-w-md">
                    {CORE_SKILLS.map((skill) => (
                        <div
                            key={skill}
                            className="border border-zinc-800 bg-zinc-900/60 px-4 py-3 font-mono text-xs text-zinc-200"
                        >
                            {skill}
                        </div>
                    ))}
                </div>

                <p className="font-mono text-xs text-zinc-500 mt-8 max-w-md leading-relaxed">
                    B.Tech in Production & Industrial Engineering — BIT Sindri. Active competitive programmer on Codeforces.
                </p>
            </div>
        </section>
    );
};