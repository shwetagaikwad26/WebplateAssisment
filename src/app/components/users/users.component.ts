import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css'],
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  filtered: any[] = [];
  search = '';
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getUsers().subscribe({
      next: (res: any) => {
        this.users = res.users || [];
        this.filtered = this.users;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  onSearch(value: string) {
    const term = value.trim().toLowerCase();
    this.filtered = !term
      ? this.users
      : this.users.filter((u) =>
          `${u.firstName} ${u.lastName}`.toLowerCase().includes(term)
        );
  }
}
