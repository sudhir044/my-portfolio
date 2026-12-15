import { MOCK_PROJECTS } from '../data/mockData';
import type { ContactPayload, Project } from '../types/portfolio';

const API_BASE = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? '';

export async function fetchProjects(): Promise<Project[]> {
    if (!API_BASE) {
        return MOCK_PROJECTS;
    }

    const response = await fetch(`${API_BASE}/api/projects`);
    if (!response.ok) {
        throw new Error(`Failed to fetch projects: ${response.status}`);
    }

    return response.json() as Promise<Project[]>;
}

export async function submitContact(payload: ContactPayload): Promise<void> {
    if (!API_BASE) {
        return;
    }

    const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error(`Failed to submit contact form: ${response.status}`);
    }
}
