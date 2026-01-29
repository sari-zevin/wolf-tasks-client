export interface User {
    id:number;
    name:string;
    email:string;
    createdAt:string;
}

export interface AuthResponse {
    token: string;
    user: User;
}

export interface LoginRequest{
    email: string;
    password: string;
}
export interface RegisterRequest{
    name: string;
    email: string;
    password: string;
}

export interface Team {
    id: number;
    name: string;
    ownerId: number;
    createdAt:string;
    memberCount: number;
}

export interface CreateTeamRequest {
  name: string;
}

export interface AddMemberRequest {
  email: string;
}