import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = environment.apiBaseUrl + '/products';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any[]>(this.api);
  }

  deleteProduct(id: number) {
    // Updated to match: DELETE: api/products/delete/{id}
    return this.http.delete(`${this.api}/delete/${id}`);
  }

  createProduct(product: any) {
    // Updated to match: POST: api/products/create
    return this.http.post(`${this.api}/create`, product);
  }

  updateProduct(id: number, product: any) {
    // Updated to match: PUT: api/products/update/{id}
    return this.http.put(`${this.api}/update/${id}`, product);
  }
}