
import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { UploadBeatComponent } from './components/upload-beat/upload-beat.component';
import { BeatDetailsComponent } from './components/beat-details/beat-details.component';
import { CartComponent } from './components/cart/cart.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'upload', component: UploadBeatComponent },
  { path: 'beats/:id', component: BeatDetailsComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' } // Fallback for unknown routes
];
