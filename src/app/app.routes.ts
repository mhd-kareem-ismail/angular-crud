import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'todos', pathMatch: 'full' },
  {
    path: 'todos',
    loadComponent: () =>
      import('./pages/todos-list/todos-list-component').then((m) => m.TodosListComponent),
  },
  {
    path: 'todos/new',
    loadComponent: () => import('./pages/todos-create/todos-create').then((m) => m.TodosCreate),
  },
  {
    path: 'todos/:id',
    loadComponent: () => import('./pages/todos-edit/todos-edit').then((m) => m.TodosEdit),
  },
  { path: '**', redirectTo: 'todos' },
];
