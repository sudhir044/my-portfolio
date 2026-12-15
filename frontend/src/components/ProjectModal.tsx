import React from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { Project } from '../types/portfolio';

const GithubIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
    >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
);

interface ProjectModalProps {
    project: Project | null;
    onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
    if (!project) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 text-white p-6 md:p-10 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white border border-zinc-800 rounded-full cursor-pointer"
                >
                    <X className="w-4 h-4" />
                </button>

                <p className="font-mono text-xs uppercase tracking-widest text-zinc-400 mb-2">
                    CASE STUDY {project.index} — {project.category}
                </p>
                <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
                    {project.title}
                </h3>
                <p className="text-zinc-300 text-sm md:text-base mb-6">{project.tagline}</p>

                <div className="space-y-4 border-t border-zinc-800 pt-6 text-sm">
                    <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1">
                            01 / Problem
                        </h4>
                        <p className="text-zinc-200 leading-relaxed">{project.problem}</p>
                    </div>
                    <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1">
                            02 / System Architecture
                        </h4>
                        <p className="text-zinc-200 leading-relaxed">{project.architecture}</p>
                    </div>
                    <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1">
                            03 / Outcome & Impact
                        </h4>
                        <p className="text-zinc-200 leading-relaxed">{project.impact}</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="font-mono text-xs px-3 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-zinc-800">
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider bg-white text-black px-5 py-2.5 font-semibold hover:bg-zinc-200 transition-colors"
                        >
                            <GithubIcon className="w-4 h-4" />
                            Source Code
                        </a>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider border border-zinc-700 px-5 py-2.5 hover:border-white transition-colors"
                        >
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};