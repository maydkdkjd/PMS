import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginData = { email: '', password: '', role: '' };

  // popup state
  popupMessage = '';
  popupType: 'success' | 'error' | 'info' = 'info';
  showPopup = false;

  constructor(private http: HttpClient) {}

  onSubmit(loginForm: NgForm) {
    if (loginForm.invalid) {
      this.openPopup('⚠️ Invalid Input', 'Please enter email, password and role.', 'error');
      return;
    }

    // send to backend (example endpoint)
    this.http.post('http://localhost:8080/api/login', this.loginData).subscribe({
      next: (res: any) => {
        this.openPopup('✅ Login Successful', 'Welcome back!', 'success');
        console.log('Login response:', res);
        // you can redirect here after login
      },
      error: (err) => {
        this.openPopup('❌ Login Failed', 'Invalid credentials.', 'error');
        console.error(err);
      }
    });
  }

  // popup methods
  openPopup(title: string, message: string, type: 'success' | 'error' | 'info') {
    this.popupMessage = `${title}\n${message}`;
    this.popupType = type;
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }
}
