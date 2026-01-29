export interface Project {
    id: number;
    name: string;
    description?: string;
    teamId: number;
    createdAt: string;
}

export interface CreateProjectRequest {
    name: string;
    description?: string;
    teamId: number;
}