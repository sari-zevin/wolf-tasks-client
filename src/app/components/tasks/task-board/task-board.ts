import { Component, OnInit, signal, computed } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { TaskService } from '../../../services/task';
import { Task, TaskStatus } from '../../../models/task.model';
import { MatDialog } from '@angular/material/dialog';
import { CreateTaskModalComponent } from '../create-task-modal/create-task-modal';

@Component({
  selector: 'app-task-board',
  imports: [CommonModule, MatButtonModule, MatCardModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss',
})
export class TaskBoardComponent implements OnInit {

  tasks = signal<Task[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string>('');
  projectId = signal<number>(0);

  todoTasks = computed(() =>
    this.tasks().filter(task => task.status === TaskStatus.TODO)
  );

  inProgressTasks = computed(() =>
    this.tasks().filter(task => task.status === TaskStatus.IN_PROGRESS)
  );

  doneTasks = computed(() =>
    this.tasks().filter(task => task.status === TaskStatus.DONE)
  );

  constructor(
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = Number(params['projectId']);
      this.projectId.set(id);
      this.loadTasks();
    });
  }

  loadTasks(): void {
    this.isLoading.set(true);
    this.taskService.getTasks(this.projectId()).subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('שגיאה בטעינת המשימות');
        this.isLoading.set(false);
      }
    });
  }

  onTaskClick(task: Task): void {
    this.router.navigate(['/projects', this.projectId(), 'tasks', task.id]);
  }

  onStatusChange(task: Task, newStatus: TaskStatus): void {
    this.taskService.updateTask(task.id, { status: newStatus }).subscribe({
      next: () => this.loadTasks(),
      error: () => this.errorMessage.set('שגיאה בעדכון סטטוס המשימה')
    });
  }

  openCreateTaskModal(): void {
    const dialogRef = this.dialog.open(CreateTaskModalComponent, {
      width: '500px',
      disableClose: true,
      data: { projectId: this.projectId() }
    }
    );
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadTasks();
      }
    });
  }
  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'HIGH':
        return 'red';
      case 'MEDIUM':
        return 'orange';
      case 'LOW':
        return 'green';
      default:
        return 'gray';
    }
  }
}