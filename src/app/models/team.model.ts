export interface Team {
  id: number;
  name: string;
  ownerId: number;
  createdAt: string;
  memberCount?: number;
}

export interface CreateTeamRequest {
  name: string;
}

export interface AddMemberRequest {
  email: string;
}