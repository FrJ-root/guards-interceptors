import { Login } from './components/login/login';
import { Admin } from './components/admin/admin';
import { authGuard } from './guards/auth-guard';
import { Home } from './components/home/home';
import { Routes } from '@angular/router';

export const routes: Routes = [

  { path: 'login', component: Login },
  { path: 'home', component: Home },
  { path: 'admin', component: Admin, canActivate: [authGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' }

];
