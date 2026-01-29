export interface Task {
    id: number;
    title: string;
    description?: string;
    status: 'todo' | 'in-progress' | 'done';
    projectId: number;
    priority: TaskPriority;
    assigneeId?: number;
    createdAt: string;
    updatedAt: string;
}

export enum TaskStatus {
    'TODO' = 'todo',
    'IN_PROGRESS' = 'in-progress',
    'DONE' = 'done'
}

export enum TaskPriority {
    'LOW' = 'low',
    'MEDIUM' = 'medium',
    'HIGH' = 'high'
}

export interface CreateTaskRequest {
    title: string;
    description?: string;
    status?: TaskStatus;
    projectId: number;
    priority?: TaskPriority;
    assigneeId?: number;
}

export interface UpdateTaskRequest {
    title?: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    assigneeId?: number;
}