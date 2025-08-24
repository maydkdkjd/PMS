import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Booking {
  id: string;
  senderName: string;
  receiverName: string;
  weightKg: number;
  serviceType: string;
  pickupDate: string;
  estimate: number;
  status: string;
}

@Component({
  selector: 'app-previous-bookings',
  templateUrl: './previous-bookings.component.html',
  styleUrls: ['./previous-bookings.component.css']
})
export class PreviousBookingsComponent implements OnInit {

  // ✅ All properties declared INSIDE class
  bookings: Booking[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchBookings();
  }

  fetchBookings(): void {
    this.http.get<Booking[]>('http://localhost:8080/api/bookings').subscribe({
      next: (data) => {
        this.bookings = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Failed to load previous bookings.';
        this.loading = false;
      }
    });
  }
}
