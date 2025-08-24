import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-homepage',
  templateUrl: './admin-homepage.component.html',
  styleUrls: ['./admin-homepage.component.css']
})
export class AdminHomepageComponent {
  totalPickups = 12;
  totalParcels = 45;
  pendingTasks = 7;
  completedTasks = 30;

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('token'); // remove JWT token
    this.router.navigate(['/login']);
  }
}
