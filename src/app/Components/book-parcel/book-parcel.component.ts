import { Component } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-parcel',
  templateUrl: './book-parcel.component.html',
  styleUrls: ['./book-parcel.component.css']
})
export class BookParcelComponent {
  constructor(private fb: FormBuilder, private router: Router) {}

  step = 1;

  form: FormGroup = this.fb.group({
    senderName: ['', [Validators.required, Validators.minLength(2)]],
    senderPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    senderAddress: ['', [Validators.required, Validators.minLength(6)]],
    senderPincode: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]{5}$/)]],

    receiverName: ['', [Validators.required, Validators.minLength(2)]],
    receiverPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    receiverAddress: ['', [Validators.required, Validators.minLength(6)]],
    receiverPincode: ['', [Validators.required, Validators.pattern(/^[1-9][0-9]{5}$/)]],

    weightKg: [1, [Validators.required, Validators.min(0.1)]],
    lengthCm: [10, [Validators.required, Validators.min(1)]],
    widthCm: [10, [Validators.required, Validators.min(1)]],
    heightCm: [10, [Validators.required, Validators.min(1)]],
    contents: ['', [Validators.required, Validators.minLength(3)]],
    fragile: [false],

    serviceType: ['standard', Validators.required],
    cod: [false],
    insurance: [false],
    pickupDate: ['', Validators.required],
    notes: ['']
  });

  get volWeightKg() {
    const l = this.form.value.lengthCm || 0;
    const w = this.form.value.widthCm || 0;
    const h = this.form.value.heightCm || 0;
    return +(l * w * h / 5000).toFixed(2);
  }

  get chargeableWeight() {
    return Math.max(this.form.value.weightKg || 0, this.volWeightKg);
  }

  get baseRatePerKg() {
    const type = this.form.value.serviceType;
    if (type === 'express') return 160;
    if (type === 'priority') return 220;
    return 120;
  }

  get estimate() {
    const weight = this.chargeableWeight || 0;
    let total = weight * this.baseRatePerKg;
    if (this.form.value.fragile) total += 40;
    if (this.form.value.cod) total += 50;
    if (this.form.value.insurance) total += Math.max(50, total * 0.02);

    const zoneA = ['11','12','40','56','70'];
    const rcPin = (this.form.value.receiverPincode || '').toString().slice(0,2);
    if (zoneA.includes(rcPin)) total += 30;

    return Math.round(total);
  }

  next() {
    if (this.step === 1 && this.formInvalid(['senderName','senderPhone','senderAddress','senderPincode'])) return;
    if (this.step === 2 && this.formInvalid(['receiverName','receiverPhone','receiverAddress','receiverPincode'])) return;
    if (this.step === 3 && this.formInvalid(['weightKg','lengthCm','widthCm','heightCm','contents'])) return;
    this.step = Math.min(4, this.step + 1);
  }

  back() {
    this.step = Math.max(1, this.step - 1);
  }

  formInvalid(keys: string[]) {
    keys.forEach(k => this.form.get(k)?.markAsTouched());
    return keys.some(k => this.form.get(k)?.invalid);
  }

  // Generate Booking ID (simple unique ID)
  private generateBookingId(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `BK${timestamp}${random}`;
  }

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const bookingData = {
      bookingId: this.generateBookingId(),  // ✅ Add booking ID
      ...this.form.value,
      chargeableWeight: this.chargeableWeight,
      estimate: this.estimate
    };

    // Redirect to invoice with bookingData
    this.router.navigate(['/invoice'], { state: { data: bookingData } });
  }
}
