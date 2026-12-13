import React from 'react';

interface NavbarProps {
    activeSection: string;
    onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
    { id: 'hero', label: 'INTRO' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'contact', label: 'CONTACT' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 mix-blend-difference text-white">
            <button
                onClick={() => onNavigate('hero')}
                className="font-mono text-sm font-bold tracking-widest uppercase cursor-pointer"
            >
                SUDHIR.VERMA
            </button>

            <nav className="hidden md:flex items-center gap-8">
                {NAV_ITEMS.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onNavigate(item.id)}
                        className={`font-mono text-xs tracking-widest transition-opacity cursor-pointer ${activeSection === item.id ? 'opacity-100 underline underline-offset-8' : 'opacity-60 hover:opacity-100'
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>

            <a
                href="#contact"
                onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                }}
                className="font-mono text-xs border border-white/40 px-4 py-1.5 rounded-full hover:bg-white hover:text-black transition-colors"
            >
                HIRE ME
            </a>
        </header>
    );
};