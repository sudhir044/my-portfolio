export interface Project {
    id: string;
    index: string;
    title: string;
    tagline: string;
    category: string;
    accentColor: string;
    techStack: string[];
    problem: string;
    architecture: string;
    impact: string;
    liveUrl?: string;
    githubUrl?: string;
}

export interface ExperienceItem {
    id: string;
    period: string;
    role: string;
    organization: string;
    location: string;
    highlights: string[];
}

export interface ContactPayload {
    name: string;
    email: string;
    message: string;
}