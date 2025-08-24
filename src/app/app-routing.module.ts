import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserHomepageComponent } from './Components/user-homepage/user-homepage.component';
import { AdminHomepageComponent } from './Components/admin-homepage/admin-homepage.component';
import { LoginComponent } from './Components/login/login.component';
import { SignupComponent } from './Components/signup/signup.component';
import { BookParcelComponent } from './Components/book-parcel/book-parcel.component';
import { InvoiceComponent } from './Components/invoice/invoice.component';
import { DeliveryUpdateComponent } from './Components/delivery-update/delivery-update.component';
import { TrackParcelComponent } from './Components/track-parcel/track-parcel.component';
import { PreviousBookingsComponent } from './Components/previous-bookings/previous-bookings.component';
import { PayBillComponent } from './Components/pay-bill/pay-bill.component';
import { HomepageComponent } from './Components/homepage/homepage.component';
import { SupportComponent } from './Components/support/support.component';
import { PickupManagementComponent } from './Components/pickup-management/pickup-management.component';

const routes: Routes = [
  { path: '', component: HomepageComponent },  // Default landing page
  { path: 'signup', component: SignupComponent },
  { path: 'login', component: LoginComponent },
  { path: 'user-home', component: UserHomepageComponent },
  { path: 'admin-home', component: AdminHomepageComponent },
  { path: 'book-parcel', component: BookParcelComponent },
  { path: 'invoice', component: InvoiceComponent },
  { path: 'delivery-update', component: DeliveryUpdateComponent },
  { path: 'delivery-track', component: TrackParcelComponent },
  { path: 'previous-bookings', component: PreviousBookingsComponent },
  { path: 'support', component: SupportComponent },
  { path: 'pay-bill', component: PayBillComponent },
  { path: 'pickup-management', component: PickupManagementComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
