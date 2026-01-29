import { Component, Inject, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../../services/project';

@Component({
  selector: 'app-create-project-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatDialogModule, MatProgressSpinnerModule],
  templateUrl: './create-project-modal.html',
  styleUrl: './create-project-modal.scss',
})
export class CreateProjectModalComponent {
  projectForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    description: new FormControl('')
  });

  isLoading = signal(false);
  errorMessage = signal('');

  constructor(
    private dialogRef: MatDialogRef<CreateProjectModalComponent>,
    private projectService: ProjectService,
    @Inject(MAT_DIALOG_DATA) public data: { teamId: number }
  ) { }

  onSubmit(): void {
    if (this.projectForm.invalid) {
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set('');
    const request = {
      name: this.projectForm.value.name!,
      description: this.projectForm.value.description || '',
      teamId: this.data.teamId
    };

    this.projectService.createProject(request).subscribe({
      next: (project) => {
        this.isLoading.set(false);
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set('שגיאה ביצירת הפרויקט');
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
