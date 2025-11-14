import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  username = '';
  email = '';
  password = '';

  errorMessage: string = '';
  successMessage: string = '';

  constructor(private router: Router) {}

  onSignup() {

    if (!this.username || !this.email || !this.password) {
      this.errorMessage = "All fields are required!";
      this.successMessage = "";
      return;
    }

    const newUser = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    let users = localStorage.getItem('users');

    if (users) {
      let userArray = JSON.parse(users);

      // Check if email is already used
      let exists = userArray.find((u: any) => u.email === this.email);
      if (exists) {
        this.errorMessage = "Email already exists! Try logging in.";
        this.successMessage = "";
        return;
      }

      userArray.push(newUser);
      localStorage.setItem('users', JSON.stringify(userArray));

    } else {
      localStorage.setItem('users', JSON.stringify([newUser]));
    }

    this.errorMessage = "";
    this.successMessage = "Signup successful! Redirecting to login...";

    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 1500);
  }
}
