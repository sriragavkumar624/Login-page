import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: true,
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.css']
})
export class WelcomeComponent implements OnInit {

  username: string = "";   // 👈 ADD THIS LINE

  constructor(private router: Router) {}

  ngOnInit() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const loggedUser = JSON.parse(localStorage.getItem('user') || '{}');

    // Find logged-in user
    const match = users.find((u: any) => u.email === loggedUser.email);

    if (match) {
      this.username = match.username;   // 👈 SET USERNAME HERE
    }
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
