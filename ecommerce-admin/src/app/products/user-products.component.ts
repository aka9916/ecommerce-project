import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { ProductService } from '../services/product.service';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-products',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  templateUrl: './user-products.component.html',
  styleUrls: ['./user-products.component.css']
})
export class UserProductsComponent implements OnInit {
  products: any[] = [];

  constructor(
    private productService: ProductService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe((data: any[]) => {
      // Only show available products
      this.products = data.filter(p => p.isActive);
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
