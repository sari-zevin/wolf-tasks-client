import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { TeamListComponent } from './components/teams/team-list/team-list';
import { ProjectListComponent } from './components/projects/project-list/project-list';
import { TaskBoardComponent } from './components/tasks/task-board/task-board';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'teams', component: TeamListComponent, canActivate: [authGuard] },
  { path: 'teams/:teamId/projects', component: ProjectListComponent, canActivate: [authGuard] },  // ← : לפני teamId!
  { path: 'projects/:projectId/tasks', component: TaskBoardComponent, canActivate: [authGuard] },  // ← : לפני projectId!
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];