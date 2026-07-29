import { Routes } from '@angular/router';

export const certificationsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./certifications.component').then(m => m.CertificationsComponent),
    data: { title: 'Certifications | Porta Portfolio' }
  }
];