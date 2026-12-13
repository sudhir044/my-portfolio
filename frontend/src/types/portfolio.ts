export interface Project {
    id: string;
    index: string;
    title: string;
    tagline: string;
    category: string;
    techStack: string[];
    accentColor: string;
    liveUrl?: string;
    githubUrl?: string;
}


export interface ContactPayload {
    name: string;
    email: string;
    message: string;

}