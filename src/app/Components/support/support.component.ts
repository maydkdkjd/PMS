import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-customer-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.css']
})
export class SupportComponent {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  submitForm(form: NgForm) {
    if (form.invalid) return;
    alert(`Thank you ${this.contact.name}, your message has been sent!`);
    console.log('Contact form data:', this.contact);
    form.reset();
  }
}
