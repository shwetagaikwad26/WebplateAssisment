import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
   profile: any = null;
    loading = true;
  
    constructor(private api: ApiService) {}
  
    ngOnInit() {
      this.api.getProfile().subscribe({
        next: (res) => {
          console.log('profie',res);
          
          this.profile = res;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        },
      });
    }
}
