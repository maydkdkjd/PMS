import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invoice',
  templateUrl: './invoice.component.html',
  styleUrls: ['./invoice.component.css']
})
export class InvoiceComponent {
  bookingData: any;

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.bookingData = nav?.extras?.state?.['data'];
  }

  // Download invoice as PDF
  downloadInvoice() {
    window.print(); // simple print -> can be saved as PDF
  }

  // Go to payment page
  goToPayment() {
    this.router.navigate(['/pay-bill'], { state: { data: this.bookingData } });
  }
}
