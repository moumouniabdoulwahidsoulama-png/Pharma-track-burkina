import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { DashboardComponent } from './components/dashboard/dashboard';
import { MedicinesComponent } from './components/medicines/medicines';
import { SalesComponent } from './components/sales/sales';
import { AddMedicineComponent } from './components/add-medicine/add-medicine';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'medicines', component: MedicinesComponent, canActivate: [AuthGuard] },
  { path: 'sales', component: SalesComponent, canActivate: [AuthGuard] },
  { path: 'add-medicine', component: AddMedicineComponent, canActivate: [AuthGuard] },
  { path: 'reports', loadComponent: () => import ('./components/reports/reports'). then(m => m.ReportsComponent)},
  {
    path: 'suppliers',
    loadComponent: () => import('./components/suppliers/suppliers').then(m => m.SuppliersComponent)
  },
  {
    path: 'invoicing',
    loadComponent: () => import('./components/invoicing/invoicing').then(m => m.InvoicingComponent)
  },
  {
    path: 'settings',
    loadComponent: () => import('./components/settings/settings').then(m => m.SettingsComponent)
  },
  { path: '**', redirectTo: '/dashboard' }
];