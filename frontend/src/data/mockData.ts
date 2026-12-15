import type { ExperienceItem, Project } from '../types/portfolio';

export const MOCK_PROJECTS: Project[] = [
    {
        id: 'tourx',
        index: '01',
        title: 'TOURX',
        tagline: 'AI & blockchain-enabled eco and cultural tourism platform for Jharkhand.',
        category: 'SIH 2025 • FULL-STACK & WEB3',
        accentColor: '#10b981',
        techStack: ['React', 'TypeScript', 'FastAPI', 'Solidity', 'Tailwind CSS'],
        problem:
            'Rural artisans and eco-tourism guides lacked verified digital storefronts and transparent booking provenance.',
        architecture:
            'Built an AI itinerary planner paired with smart-contract booking verification and a FastAPI microservices backend.',
        impact:
            'Designed end-to-end system architecture, API integration flow, and interactive traveler UI for Smart India Hackathon 2025.',
        githubUrl: 'https://github.com',
    },
    {
        id: 'gen-mfg',
        index: '02',
        title: 'GENMFG AI',
        tagline: 'Physics-consistent conditional generative system for manufacturing processes.',
        category: 'AI / COMPUTER VISION • MANUFACTURING',
        accentColor: '#f97316',
        techStack: ['Python', 'PyTorch', 'FastAPI', 'React', 'TypeScript'],
        problem:
            'Standard image generators hallucinate physically impossible thermal and structural artifacts in industrial datasets.',
        architecture:
            'Conditioned generative diffusion workflows on process parameters for welding, casting, and additive manufacturing.',
        impact:
            'Synthesized high-fidelity training visuals for defect inspection across three core manufacturing domains.',
        githubUrl: 'https://github.com',
    },
    {
        id: 'odoo-2026',
        index: '03',
        title: 'ODOO ERP SUITE',
        tagline: 'Modular enterprise workflow & automation engine built for Odoo Hackathon 2026.',
        category: 'GRAND FINALE • TEAM 373',
        accentColor: '#a855f7',
        techStack: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Odoo RPC'],
        problem:
            'Fragmented inventory, vendor approval, and reporting pipelines slowed down mid-scale operations.',
        architecture:
            'Developed real-time webhook synchronization and a streamlined operator dashboard over Odoo modules.',
        impact:
            'Qualified for the Odoo Hackathon 2026 Grand Finale in Gandhinagar under Team No. 373.',
        githubUrl: 'https://github.com',
    },
];

export const MOCK_EXPERIENCE: ExperienceItem[] = [
    {
        id: 'siemens',
        period: '2025 — 2026',
        role: 'Mechatronics & Software Trainee (Batch XII Scholar)',
        organization: 'Siemens Ltd.',
        location: 'Navi Mumbai, Maharashtra',
        highlights: [
            'Completed Siemens Mechatronic Systems Certification Program (SMSCP) in advanced mechatronics.',
            'Trained in industrial software workflows and designed a 3D graduation memento in Siemens NX.',
        ],
    },
    {
        id: 'iic',
        period: '2025 — 2026',
        role: 'Student Coordinator & Design Lead',
        organization: "Institution's Innovation Council (IIC) — BIT Sindri",
        location: 'Dhanbad, Jharkhand',
        highlights: [
            'Coordinated E-SUMMIT’26 and UDAAN UG Fellowship initiatives across campus.',
            'Led visual identity, event posters, large-format flex banners, and web interfaces.',
        ],
    },
];