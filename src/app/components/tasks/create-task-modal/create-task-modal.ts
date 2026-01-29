import { Component, Inject, signal } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../../services/task';
import { TaskStatus, TaskPriority } from '../../../models/task.model';

@Component({
  selector: 'app-create-task-modal',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatProgressSpinnerModule],
  templateUrl: './create-task-modal.html',
  styleUrl: './create-task-modal.scss',
})
export class CreateTaskModalComponent {
  taskForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(2)]),
    description: new FormControl(''),
    priority: new FormControl(TaskPriority.MEDIUM, [Validators.required]),
    status: new FormControl(TaskStatus.TODO, [Validators.required])
  });

  isLoading = signal(false);
  errorMessage = signal('');

  priorities = [
    { value: TaskPriority.LOW, label: 'נמוכה' },
    { value: TaskPriority.MEDIUM, label: 'בינונית' },
    { value: TaskPriority.HIGH, label: 'גבוהה' }
  ];

  statuses = [
    { value: TaskStatus.TODO, label: 'To Do' },
    { value: TaskStatus.IN_PROGRESS, label: 'In Progress' },
    { value: TaskStatus.DONE, label: 'Done' }
  ];

  constructor(private dialogRef: MatDialogRef<CreateTaskModalComponent>, private taskService: TaskService,
    @Inject(MAT_DIALOG_DATA) public data: { projectId: number }
  ) { }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      return;
    }
    this.isLoading.set(true);
    this.errorMessage.set('');

    const request = {
      title: this.taskForm.value.title!,
      description: this.taskForm.value.description || undefined,
      priority: this.taskForm.value.priority!,
      status: this.taskForm.value.status!,
      projectId: this.data.projectId
    };

    this.taskService.createTask(request).subscribe({
      next: (task) => {
        this.isLoading.set(false);
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set('שגיאה ביצירת המשימה');
      }
    });
  }
  onCancel(): void {
    this.dialogRef.close(false);
  }
}
