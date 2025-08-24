import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pickup-management',
  templateUrl: './pickup-management.component.html',
  styleUrls: ['./pickup-management.component.css']
})
export class PickupManagementComponent {
  // pickups: any[] = [];
  // newPickup: any = { customerName: '', address: '', scheduledDate: '' };
  // loading: boolean = false;
  // error: string = '';

  // constructor(private http: HttpClient) {}

  // ngOnInit(): void {
  //   this.fetchPickups();
  // }

  // fetchPickups() {
  //   this.loading = true;
  //   this.http.get<any[]>('http://localhost:8080/api/pickups').subscribe({
  //     next: (data) => {
  //       this.pickups = data;
  //       this.loading = false;
  //     },
  //     error: () => {
  //       this.error = 'Failed to load pickups';
  //       this.loading = false;
  //     }
  //   });
  // }

  // addPickup() {
  //   this.http.post('http://localhost:8080/api/pickups', this.newPickup).subscribe({
  //     next: () => {
  //       this.fetchPickups();
  //       this.newPickup = { customerName: '', address: '', scheduledDate: '' };
  //     },
  //     error: () => {
  //       this.error = 'Failed to add pickup';
  //     }
  //   });
  // }

  // updateStatus(pickup: any, status: string) {
  //   this.http.put(`http://localhost:8080/api/pickups/${pickup.id}`, { ...pickup, status }).subscribe({
  //     next: () => this.fetchPickups(),
  //     error: () => this.error = 'Failed to update pickup'
  //   });
  // }
}
