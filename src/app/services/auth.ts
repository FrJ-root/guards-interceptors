import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Auth {

  login() {
    localStorage.setItem('token', '123');
  }

  logout() {
    localStorage.removeItem('token');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

}
