import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';

  errorMessage: string = '';
  successMessage: string = '';   // <<< FIX ADDED

  constructor(private router: Router) {}

  onLogin() {

    if (!this.email || !this.password) {
      this.errorMessage = "Please enter both email and password!";
      this.successMessage = "";
      return;
    }

    let users = localStorage.getItem('users');

    if (!users) {
      this.errorMessage = "No accounts found! Please sign up first.";
      this.successMessage = "";
      return;
    }

    let userArray = JSON.parse(users);

    let match = userArray.find(
      (u: any) => u.email === this.email && u.password === this.password
    );

    if (!match) {
      this.errorMessage = "Incorrect email or password!";
      this.successMessage = "";
      return;
    }

    this.errorMessage = "";
    this.successMessage = "Login successful! Redirecting...";

    localStorage.setItem('loggedInUser', JSON.stringify(match));

    setTimeout(() => {
      this.router.navigate(['/welcome']);
    }, 1200);
  }
}
