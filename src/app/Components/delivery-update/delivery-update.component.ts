import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-delivery-updates',
  templateUrl: './delivery-update.component.html',
  styleUrls: ['./delivery-update.component.css']
})
export class DeliveryUpdateComponent implements OnInit {
  deliveries: any[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchDeliveries();
  }

  fetchDeliveries() {
    this.loading = true;
    this.http.get<any[]>('http://localhost:8080/api/deliveries').subscribe({
      next: (data) => {
        this.deliveries = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load deliveries';
        this.loading = false;
      }
    });
  }

  updateStatus(delivery: any, status: string) {
    this.http.put(`http://localhost:8080/api/deliveries/${delivery.id}`, { ...delivery, status }).subscribe({
      next: () => this.fetchDeliveries(),
      error: () => this.error = 'Failed to update delivery'
    });
  }
}
