import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  // 👁️ control for show/hide password
  showPassword: boolean = false;

  // user model
  user = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
    pincode: '',
    role: ''
  };

  // popup state
  popupTitle = '';
  popupMessage = '';
  popupType: 'success' | 'error' | 'info' = 'info';
  showPopup = false;

  constructor(private http: HttpClient) {}

  onSubmit(signupForm: NgForm) {
    // basic form + password check
    if (signupForm.invalid) {
      this.openPopup('⚠️ Invalid Input', 'Please fill all required fields correctly!', 'error');
      return;
    }

    if (this.user.password !== this.user.confirmPassword) {
      this.openPopup('⚠️ Password Mismatch', 'Passwords do not match!', 'error');
      return;
    }

    // ✅ send to backend
    this.http.post('http://localhost:8080/api/signup', this.user).subscribe({
      next: (res) => {
        this.openPopup('✅ Signup Successful', 'Your account has been created successfully.', 'success');
        console.log(res);
        signupForm.reset();
      },
      error: (err) => {
        this.openPopup('❌ Signup Failed', 'Something went wrong. Please try again.', 'error');
        console.error(err);
      }
    });
  }

  // 👁️ toggle password visibility
  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  // 🔔 popup methods
  openPopup(title: string, message: string, type: 'success' | 'error' | 'info') {
    this.popupTitle = title;
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }
}
