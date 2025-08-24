import { Component } from '@angular/core';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  role: string = 'GUEST';  // default role
  links: any[] = [];

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.role = this.authService.getRole();

    if (this.role === 'USER') {
      this.links = [
        { label: 'Home', path: '/user-home' },
        { label: 'Book Parcel', path: '/book-parcel' },
        { label: 'My Bookings', path: '/previous-bookings' },
        { label: 'Logout', path: '/logout' }
      ];
    } else if (this.role === 'ADMIN') {
      this.links = [
        { label: 'Dashboard', path: '/admin-home' },
        { label: 'Manage Pickups', path: '/pick-management' },
        { label: 'Delivery Update', path: '/delivery-update' },
        { label: 'Logout', path: '/logout' }
      ];
    } else {
      // Landing / Guest
      this.links = [
        { label: 'Home', path: '/' },
        { label: 'Login', path: '/login' },
        { label: 'Signup', path: '/signup' }
      ];
    }
  }
}
