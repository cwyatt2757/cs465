import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  credentials: User = {
    name: '',
    email: '',
    password: ''
  };

  constructor(
    private authentication: Authentication,
    private router: Router
  ) {}

  public onLoginSubmit(): void {
    this.authentication.login(this.credentials)
      .subscribe({
        next: (response) => {
          this.authentication.saveToken(response.token);
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Login failed', err);
        }
      });
  }
}