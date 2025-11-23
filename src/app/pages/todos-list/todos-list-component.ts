import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todos-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './todos-list.component.html',
  styleUrl: './todos-list.component.css',
})
export class TodosListComponent implements OnInit {
  todos: Todo[] = [];
  loading = false;

  constructor(private todoservice: TodoService) {
    console.log('TodosListComponent constructor');
  }
  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos() {
    this.loading = true;
    this.todoservice.findAll().subscribe({
      next: (data) => {
        this.todos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  remove(id: number) {
    if (!confirm('Delete this todo?')) return;
    this.todoservice.delete(id).subscribe({
      next: () => (this.todos = this.todos.filter((t) => t.id !== id)),
      error: (err) => console.log(err),
    });
  }
}
