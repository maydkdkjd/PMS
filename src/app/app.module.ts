import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';

import { LoginComponent } from './Components/login/login.component';
import { SignupComponent } from './Components/signup/signup.component';
import { UserHomepageComponent } from './Components/user-homepage/user-homepage.component';
import { BookParcelComponent } from './Components/book-parcel/book-parcel.component';
import { NavbarComponent } from './Utils/navbar/navbar.component';
import { InvoiceComponent } from './Components/invoice/invoice.component';
import { AdminHomepageComponent } from './Components/admin-homepage/admin-homepage.component';
import { DeliveryUpdateComponent } from './Components/delivery-update/delivery-update.component';
import { TrackParcelComponent } from './Components/track-parcel/track-parcel.component';
import { PreviousBookingsComponent } from './Components/previous-bookings/previous-bookings.component';
import { PayBillComponent } from './Components/pay-bill/pay-bill.component';
import { PopupComponent } from './Utils/pop-up/pop-up.component';
import { FooterComponent } from './Utils/footer/footer.component';
import { HomepageComponent } from './Components/homepage/homepage.component';
import { SupportComponent } from './Components/support/support.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    UserHomepageComponent,
    BookParcelComponent,
    NavbarComponent,
    InvoiceComponent,
    AdminHomepageComponent,
    DeliveryUpdateComponent,
    TrackParcelComponent,
    PreviousBookingsComponent,
    PayBillComponent,
    PopupComponent,
    FooterComponent,
    HomepageComponent,
    SupportComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
