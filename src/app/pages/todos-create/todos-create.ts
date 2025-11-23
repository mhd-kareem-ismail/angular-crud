import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-todos-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todos-create.html',
  styleUrl: './todos-create.css',
})
export class TodosCreate {
  title = '';
  completed = false;
  saving = false;

  constructor(private todoService: TodoService, private router: Router) {}

  create() {
    if (!this.title.trim()) return alert('Please provide title');
    this.saving = true;
    this.todoService.create({ title: this.title, completed: this.completed }).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/todos']);
      },
      error: (err) => {
        this.saving = false;
        console.error(err);
      },
    });
  }
}
