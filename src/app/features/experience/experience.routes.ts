import { Routes } from '@angular/router';

export const experienceRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./experience.component').then(m => m.ExperienceComponent),
    data: { title: 'Experience | Porta Portfolio' }
  }
];