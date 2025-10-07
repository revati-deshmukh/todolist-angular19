import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { TodoListComponent, Todo } from '../todo-list/todo-list.component';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, NavbarComponent, TodoListComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  user: any = null;

  constructor(private router: Router) {
    const sessionData = sessionStorage.getItem('user');
    this.user = sessionData ? JSON.parse(sessionData) : null;
  }

  logout() {
    sessionStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  myTodos = signal<Todo[]>([
    { text: 'Learn Angular Signals', completed: false },
    { text: 'Build Todo List with model()', completed: false },
  ]);
}
