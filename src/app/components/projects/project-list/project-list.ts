import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectService } from '../../../services/project';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Project } from '../../../models/project.model';
import { MatDialog } from '@angular/material/dialog';
import { CreateProjectModalComponent } from '../create-project-modal/create-project-modal';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './project-list.html',
  styleUrl: './project-list.scss',
})
export class ProjectListComponent implements OnInit {

  constructor(private projectService: ProjectService, private router: Router, private route: ActivatedRoute, private dialog: MatDialog) { }

  projects = signal<Project[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string>('');
  teamId = signal<number>(0);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['teamId']);
      this.teamId.set(id);
      this.loadProjects();
    });
    this.loadProjects();
  }
  loadProjects(): void {
    this.isLoading.set(true);
    this.projectService.getProjects().subscribe({
      next: (projects) => {
        this.projects.set(projects);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('שגיאה בטעינת הפרויקטים');
        this.isLoading.set(false);
      }
    });
  }
  onProjectClick(projectId: number): void {
    this.router.navigate(['/projects', projectId, 'tasks']);
  }
  openCreateProjectModal(): void {
    const dialogRef = this.dialog.open(CreateProjectModalComponent, {
      width: '500px',
      disableClose: true,
      data: { teamId: this.teamId() }
    }
    );

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadProjects();
      }
    });

  }
}
