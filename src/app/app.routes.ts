import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'home',
    loadComponent: () =>
      import('./pages/public/home/home')
        .then(m => m.Home)
  },

  {
    path: 'servicios',
    loadComponent: () =>
      import('./pages/public/servicios/servicios')
        .then(m => m.Servicios)
  },

  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/public/contacto/contacto')
        .then(m => m.Contacto)
  },

  {
    path: 'productos',
    loadComponent: () =>
      import('./pages/public/productos/productos')
        .then(m => m.Productos)
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/public/login/login')
        .then(m => m.Login)
  },

  {
    path: 'implementacion',
    loadComponent: () =>
      import('./pages/public/implementacion/implementacion')
        .then(m => m.Implementacion)
  },

  {
    path: 'empleado/pedidos',
    loadComponent: () =>
      import('./pages/empleado/pedidos/pedidos')
        .then(m => m.Pedidos)
  },

  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./pages/admin/dashboard/dashboard')
        .then(m => m.Dashboard)
  },

  { path: '**', redirectTo: 'home' }
];