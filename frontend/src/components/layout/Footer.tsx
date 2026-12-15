import React from 'react';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
    return (
        <footer className="w-full border-t border-zinc-800/60 py-4 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-xs text-zinc-400">
            <span>© {CURRENT_YEAR} SUDHIR KUMAR VERMA</span>
            <div className="flex items-center gap-6">
                <a href="https://github.com/sudhir044" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    GITHUB
                </a>
                <a href="www.linkedin.com/in/sudhir-kumar-verma11" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    LINKEDIN
                </a>
                <a href="https://codeforces.com/profile/sudhir044" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                    CODEFORCES
                </a>
            </div>
        </footer>
    );
};