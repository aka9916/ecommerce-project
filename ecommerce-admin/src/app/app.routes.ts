import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login.component';
import { AdminComponent } from './admin/admin.component';
import { UserProductsComponent } from './products/user-products.component';
import { authGuard } from './auth/auth.guard';
import { adminGuard } from './auth/admin.guard'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard]
  },

  {
    path: 'products',
    component: UserProductsComponent,
    canActivate: [authGuard]
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];