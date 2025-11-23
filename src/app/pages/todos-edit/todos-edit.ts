import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-todos-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todos-edit.html',
  styleUrl: './todos-edit.css',
})
export class TodosEdit implements OnInit {
  todo: Todo | null = null;
  saving = false;

  constructor(
    private todoService: TodoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/todos']);
      return;
    }

    this.todoService.findById(id).subscribe({
      next: (t) => (this.todo = t),
      error: (err) => {
        console.error(err);
        this.router.navigate(['/todos']);
      },
    });
  }

  save() {
    if (!this.todo) return;
    this.saving = true;
    this.todoService
      .update(this.todo.id, { title: this.todo.title, completed: this.todo.completed })
      .subscribe({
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
