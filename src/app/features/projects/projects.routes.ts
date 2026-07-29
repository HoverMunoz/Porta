import { Routes } from '@angular/router';

export const projectsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./projects.component').then(m => m.ProjectsComponent),
    data: { title: 'Projects | Porta Portfolio' }
  }
];