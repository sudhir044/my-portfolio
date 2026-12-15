import React, { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { ProjectModal } from '../components/ProjectModal';

interface ProjectsSectionProps {
    projects: Project[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects }) => {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <>
            {/* Curtain Slide: Full-Bleed Black Interlude */}
            <section
                id="projects"
                className="snap-slide bg-zinc-950 text-white flex flex-col items-center justify-center px-6"
            >
                <p className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-500 mb-4">
                    SELECTED ENGINEERING WORK
                </p>
                <h2 className="text-6xl sm:text-8xl md:text-9xl font-black tracking-tighter uppercase select-none">
                    PROJECTS
                </h2>
                <p className="font-mono text-xs text-zinc-500 mt-6">
                    01 — {String(projects.length).padStart(2, '0')} FEATURED BUILDS
                </p>
            </section>

            {/* Individual 50/50 Split-Screen Project Slides */}
            {projects.map((project) => (
                <section
                    key={project.id}
                    id={`project-${project.id}`}
                    className="snap-slide grid grid-cols-1 md:grid-cols-2"
                >
                    {/* Left 50%: White Canvas with Project Narrative */}
                    <div className="bg-white text-zinc-950 flex flex-col justify-between p-8 md:p-16 pt-24">
                        <div>
                            <span className="font-mono text-xs tracking-widest uppercase text-zinc-500">
                                PROJECT {project.index} / {project.category}
                            </span>
                            <h3 className="text-4xl md:text-6xl font-black tracking-tight uppercase mt-3">
                                {project.title}
                            </h3>
                            <p className="mt-4 max-w-md text-zinc-700 text-sm md:text-base leading-relaxed">
                                {project.tagline}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex items-center gap-2 bg-zinc-950 text-white font-mono text-xs uppercase tracking-wider px-6 py-3.5 hover:bg-zinc-800 transition-colors cursor-pointer"
                            >
                                <span>View Case Study</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Right 50%: Dark Canvas with Tech Stack & Straddling Mockup */}
                    <div className="bg-zinc-950 text-white flex flex-col justify-between p-8 md:p-16 pt-24 relative">
                        <div className="md:pl-16 flex flex-wrap gap-2 justify-start md:justify-end">
                            {project.techStack.map((tech) => (
                                <span
                                    key={tech}
                                    className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 border border-zinc-800 text-zinc-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Interactive UI Preview Card straddling the 50/50 center seam on desktop */}
                        <div
                            onClick={() => setSelectedProject(project)}
                            className="my-auto md:-ml-36 z-20 w-full max-w-md bg-zinc-900 border border-zinc-700/80 shadow-2xl p-6 cursor-pointer group hover:-translate-y-1 transition-transform"
                        >
                            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                                    <span
                                        className="w-2.5 h-2.5 rounded-full"
                                        style={{ backgroundColor: project.accentColor }}
                                    />
                                </div>
                                <span className="font-mono text-[10px] text-zinc-400 uppercase">
                                    SYSTEM PREVIEW
                                </span>
                            </div>

                            <div className="flex items-start gap-4">
                                <div
                                    className="p-3 rounded-lg shrink-0"
                                    style={{ backgroundColor: `${project.accentColor}20`, color: project.accentColor }}
                                >
                                    <Layers className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-mono text-xs text-zinc-400">ARCHITECTURE</p>
                                    <p className="text-sm text-zinc-200 mt-1 line-clamp-3">
                                        {project.architecture}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 pt-3 border-t border-zinc-800 flex items-center justify-between font-mono text-xs text-zinc-400 group-hover:text-white transition-colors">
                                <span>CLICK TO INSPECT CASE STUDY</span>
                                <ArrowUpRight className="w-4 h-4" />
                            </div>
                        </div>

                        <p className="font-mono text-xs text-zinc-500 md:text-right">
                            OUTCOME: {project.impact}
                        </p>
                    </div>
                </section>
            ))}

            <ProjectModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </>
    );
};