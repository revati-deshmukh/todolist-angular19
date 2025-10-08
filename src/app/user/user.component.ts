import { Component, signal } from '@angular/core';
import { UserService, User } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [FormsModule, CommonModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss',
})
export class UserComponent {
  name = signal('');
  email = signal('');
  age = signal<number | null>(null);
  users = signal<User[]>([]);

  constructor(private userService: UserService) {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((users) => this.users.set(users));
  }

  addUser() {
    const newUser: User = {
      name: this.name(),
      email: this.email(),
      age: this.age() || 0,
    };

    this.userService.addUser(newUser).subscribe(() => {
      this.loadUsers();
      this.name.set('');
      this.email.set('');
      this.age.set(null);
    });
  }

  deleteUser(id: number) {
    this.userService.deleteUser(id).subscribe(() => this.loadUsers());
  }
}
