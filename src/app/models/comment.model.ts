export interface Comment {
    id: number;
    content: string;
    taskId: number;
    authorId: number;
    createdAt: string;
}

export interface CreateCommentRequest {
    content: string;
    taskId: number;
}