import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      // ✅ Simple mock check (replace with real validation if needed)
      if (username === 'revati' && password === 'admin') {
        // Store in sessionStorage (clears when tab/browser closes)
        sessionStorage.setItem('user', JSON.stringify({ username }));

        this.router.navigate(['/dashboard']); // redirect after login
      } else {
        this.errorMessage = 'Invalid username or password!';
      }
    }
  }
}
