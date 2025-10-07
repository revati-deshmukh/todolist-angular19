import { CommonModule } from '@angular/common';
import { Component, model, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.scss',
})
export class TodoListComponent {
  todos = model<Todo[]>([]);

  newTask = signal('');

  addTask() {
    if (this.newTask().trim()) {
      this.todos.set([
        ...this.todos(),
        { text: this.newTask(), completed: false },
      ]);
      this.newTask.set('');
    }
  }

  toggleTask(todo: Todo) {
    const updated = this.todos().map((t) =>
      t === todo ? { ...t, completed: !t.completed } : t
    );
    this.todos.set(updated);
  }

  removeTask(index: number) {
    const updated = this.todos().filter((_, i) => i !== index);
    this.todos.set(updated);
  }
}
