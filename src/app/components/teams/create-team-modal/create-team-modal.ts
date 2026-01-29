import { Component, signal } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { TeamService } from '../../../services/team';

@Component({
  selector: 'app-create-team-modal',
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatDialogModule, MatProgressSpinnerModule],
  templateUrl: './create-team-modal.html',
  styleUrl: './create-team-modal.scss',
})
export class CreateTeamModalComponent {

  nameControl = new FormControl('', [Validators.required, Validators.minLength(2)]);
  isLoading = signal(false);
  errorMessage = signal<string>('');

  constructor(
    private dialogRef: MatDialogRef<CreateTeamModalComponent>,
    private teamService: TeamService
  ) { }

  onSubmit(): void {
    if (this.nameControl.invalid) {
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    const request = { name: this.nameControl.value! };
    this.teamService.createTeam(request).subscribe({
      next: (team) => {
        this.isLoading.set(false);
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set('שגיאה ביצירת הצוות');
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

}
