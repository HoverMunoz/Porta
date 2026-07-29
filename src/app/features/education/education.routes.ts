import { Routes } from '@angular/router';

export const educationRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./education.component').then(m => m.EducationComponent),
    data: { title: 'Education | Porta Portfolio' }
  }
];