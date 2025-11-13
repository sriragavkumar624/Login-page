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

  constructor(private router: Router) {}

  onSignup() {
    const newUser = {
      username: this.username,
      email: this.email,
      password: this.password
    };

    // Get existing users from localStorage
    let users = localStorage.getItem('users');

    if (users) {
      // Convert existing data to array
      let userArray = JSON.parse(users);

      // Add new user
      userArray.push(newUser);

      // Save back to localStorage
      localStorage.setItem('users', JSON.stringify(userArray));

    } else {
      // If no users exist yet
      localStorage.setItem('users', JSON.stringify([newUser]));
    }

    alert("Signup successful! Data saved permanently in Local Storage.");

    this.router.navigate(['/login']);
  }
}
