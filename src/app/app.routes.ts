import { Routes } from '@angular/router';
import { anonymousGuard, authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  {
    path: 'login',
    title: 'Masuk | Manajemen Karyawan',
    canActivate: [anonymousGuard],
    loadComponent: () => import('./features/login/login').then(m => m.Login),
  },
  {
    path: 'employees',
    canActivate: [authGuard],
    loadComponent: () => import('./features/employee/employee').then(m => m.Employee),
    children: [
      {
        path: '',
        title: 'Daftar Karyawan',
        loadComponent: () =>
          import('./features/employee-list/employee-list').then(m => m.EmployeeList),
      },
      {
        path: 'add',
        title: 'Tambah Karyawan',
        loadComponent: () =>
          import('./features/employee-create/employee-create').then(m => m.EmployeeCreate),
      },
      {
        path: ':id',
        title: 'Detail Karyawan',
        loadComponent: () =>
          import('./features/employee-detail/employee-detail').then((m) => m.EmployeeDetail),
      },
    ],
  },
  { path: '**', redirectTo: 'employees' },
];
