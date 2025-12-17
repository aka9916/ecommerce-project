import { Component, OnInit } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../services/category.service';
import { ProductService } from '../services/product.service';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, DecimalPipe, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  categories: any[] = [];
  products: any[] = [];
  filteredProducts: any[] = [];
  selectedCategoryId: string = '';
  selectedProductId: string = '';

  // Modal state
  showProductForm = false;
  isEditMode = false;
  formProduct: any = {
    name: '',
    description: '',
    sku: '',
    price: 0,
    stockQuantity: 0,
    categoryId: ''
  };

  constructor(
    private categoryService: CategoryService,
    private productService: ProductService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.categoryService.getCategories().subscribe((data: any[]) => {
      this.categories = data;
    });
    this.productService.getProducts().subscribe((data: any[]) => {
      this.products = data;
      this.filteredProducts = data; // <-- Set here
    });
  }

  onFilterChange() {
    this.filteredProducts = this.products.filter(product => {
      const categoryMatch = this.selectedCategoryId ? product.categoryName === this.getCategoryNameById(this.selectedCategoryId) : true;
      const productMatch = this.selectedProductId ? product.id == this.selectedProductId : true;
      return categoryMatch && productMatch;
    });
  }

  getCategoryNameById(id: string): string | undefined {
    return this.categories.find(cat => cat.id == id)?.name;
  }

  // Modal openers
  onCreateProductClick() {
    this.isEditMode = false;
    this.formProduct = {
      name: '',
      description: '',
      sku: '',
      price: 0,
      stockQuantity: 0,
      categoryId: ''
    };
    this.showProductForm = true;
  }

  onEditProduct(product: any) {
    this.isEditMode = true;
    this.formProduct = {
      id: product.id,
      name: product.name,
      description: product.description || '',
      sku: product.sku,
      price: product.price,
      stockQuantity: product.stockQuantity,
      categoryId: this.categories.find(c => c.name === product.categoryName)?.id || ''
    };
    this.showProductForm = true;
  }

  onCancelProductForm() {
    this.showProductForm = false;
  }

  onProductFormSubmit() {
    const action$ = this.isEditMode
      ? this.productService.updateProduct(this.formProduct.id, this.formProduct)
      : this.productService.createProduct(this.formProduct);

    action$.subscribe(() => {
      this.showProductForm = false;
      this.formProduct = { name: '', description: '', sku: '', price: 0, stockQuantity: 0, categoryId: '' };
      this.refreshProducts();   // reload grid immediately
    });
  }

  onDeleteProduct(id: number) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    this.productService.deleteProduct(id).subscribe(() => {
      this.refreshProducts();   // reload grid immediately
    });
  }

  refreshProducts() {
    this.productService.getProducts().subscribe({
      next: (data: any[]) => {
        this.products = data;
        this.filteredProducts = data;
        this.onFilterChange();   // re-apply current filters
      },
      error: () => { }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}