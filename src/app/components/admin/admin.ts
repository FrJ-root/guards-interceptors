import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})

export class Admin {
  http = inject(HttpClient);

  getData() {
    this.http.get('https://jsonplaceholder.typicode.com/todos/1')
      .subscribe(data => console.log('Data received:', data));
  }
}
