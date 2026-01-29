import { Team } from '../../../models/team.model';
import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TeamService } from '../../../services/team';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { CreateTeamModalComponent } from '../create-team-modal/create-team-modal';

@Component({
  selector: 'app-team-list',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatProgressSpinnerModule],
  templateUrl: './team-list.html',
  styleUrl: './team-list.scss',
})
export class TeamListComponent implements OnInit {

  constructor(private teamService: TeamService, private router: Router, private dialog: MatDialog) { }

  teams = signal<Team[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string>('');

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.isLoading.set(true);
    this.teamService.getTeams().subscribe({
      next: (teams) => {
        this.teams.set(teams);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('שגיאה בטעינת הצוותים');
        this.isLoading.set(false);
      }
    });
  }

  onTeamClick(teamId: number): void {
    this.router.navigate(['/teams', teamId, 'projects']);
  }

  openCreateTeamModal(): void {
    const dialogRef = this.dialog.open(CreateTeamModalComponent, {
      width: '500px',
      disableClose: true
    }
    );

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadTeams();
      }
    });
  }
}
