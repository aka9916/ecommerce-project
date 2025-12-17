import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {

  products: any[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.getProducts().subscribe((res: any[]) => this.products = res);
  }

  delete(id: number) {
    this.service.deleteProduct(id).subscribe(() => this.load());
  }

  private load() {
    this.service.getProducts().subscribe((res: any[]) => this.products = res);
  }
}