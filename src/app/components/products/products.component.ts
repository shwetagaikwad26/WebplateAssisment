import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
})
export class ProductsComponent implements OnInit{
  products: any[] = [];
  sortedProducts: any[] = [];
  loading = true;
  sortDirection: 'asc' | 'desc' | 'none' = 'none';

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getProducts().subscribe({
      next: (res: any) => {
        this.products = res.products || [];
        this.sortedProducts = [...this.products];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }

  toggleSort() {
    if (this.sortDirection === 'none' || this.sortDirection === 'desc') {
      this.sortDirection = 'asc';
    } else {
      this.sortDirection = 'desc';
    }

    this.sortedProducts = [...this.products].sort((a, b) =>
      this.sortDirection === 'asc' ? a.price - b.price : b.price - a.price
    );
  }
}
