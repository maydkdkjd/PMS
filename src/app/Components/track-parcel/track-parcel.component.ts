import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-track',
  templateUrl: './track-parcel.component.html',
  styleUrls: ['./track-parcel.component.css']
})
export class TrackParcelComponent {
  bookingId: string = '';
  trackingInfo: any = null;
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient) {}

  onTrack(form: NgForm) {
    if (!this.bookingId) {
      this.error = "⚠️ Please enter a valid Booking ID";
      return;
    }
    this.error = '';
    this.loading = true;

    this.http.get(`http://localhost:8080/api/track/${this.bookingId}`).subscribe({
      next: (res: any) => {
        this.trackingInfo = res;
        this.loading = false;
      },
      error: (err) => {
        this.error = "❌ Booking ID not found!";
        this.loading = false;
        this.trackingInfo = null;
        console.error(err);
      }
    });
  }
}
