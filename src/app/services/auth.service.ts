import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 private tokenKey = 'token';
private base = 'https://dummyjson.com';


constructor(private http: HttpClient) {}


login(username: string, password: string) {
const url = `${this.base}/auth/login`;
return this.http.post<any>(url, { username, password }).pipe(
tap(res => {
if (res && res.token) {
localStorage.setItem(this.tokenKey, res.token);
}
})
);
}


logout() {
localStorage.removeItem(this.tokenKey);
}


getToken(): string | null {
return localStorage.getItem(this.tokenKey);
}


isAuthenticated(): boolean {
return !!this.getToken();
}
}
