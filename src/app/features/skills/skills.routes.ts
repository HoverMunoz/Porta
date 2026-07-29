import { Routes } from '@angular/router';

export const skillsRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./skills.component').then(m => m.SkillsComponent),
    data: { title: 'Skills | Porta Portfolio' }
  }
];