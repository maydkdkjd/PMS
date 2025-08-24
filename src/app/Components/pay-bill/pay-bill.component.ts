import { Component } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './pay-bill.component.html',
  styleUrls: ['./pay-bill.component.css']
})
export class PayBillComponent {
  paymentMethod: string = '';
  paymentSuccess: boolean = false;

  processPayment() {
    // Here you’ll integrate with backend API (Spring Boot)
    setTimeout(() => {
      this.paymentSuccess = true;
    }, 1000);
  }
}
