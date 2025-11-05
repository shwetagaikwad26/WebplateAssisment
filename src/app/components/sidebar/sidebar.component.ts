import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {

  showpopup : boolean = false;
  constructor(public auth: AuthService, private router: Router) {}


  logoutpopup(){
    this.showpopup = true;
  }
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
