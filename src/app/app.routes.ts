import { Routes } from '@angular/router';
import { Register } from './component/register/register';
import { Login } from './component/login/login';
import { Home } from './component/home/home';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
