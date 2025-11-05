import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private base = 'https://dummyjson.com';
constructor(private http: HttpClient) {}


getProfile(): Observable<any> {
return this.http.get(`${this.base}/auth/me`);
}


getUsers(): Observable<any> {
return this.http.get(`${this.base}/users`);
}


getProducts(): Observable<any> {
return this.http.get(`${this.base}/products`);
}
}
