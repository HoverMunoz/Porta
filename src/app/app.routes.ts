export const appRoutes: any[] = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.routes').then(m => m.homeRoutes)
  },
  {
    path: 'about',
    loadChildren: () => import('./features/about/about.routes').then(m => m.aboutRoutes)
  },
  {
    path: 'skills',
    loadChildren: () => import('./features/skills/skills.routes').then(m => m.skillsRoutes)
  },
  {
    path: 'projects',
    loadChildren: () => import('./features/projects/projects.routes').then(m => m.projectsRoutes)
  },
  {
    path: 'experience',
    loadChildren: () => import('./features/experience/experience.routes').then(m => m.experienceRoutes)
  },
  {
    path: 'education',
    loadChildren: () => import('./features/education/education.routes').then(m => m.educationRoutes)
  },
  {
    path: 'certifications',
    loadChildren: () => import('./features/certifications/certifications.routes').then(m => m.certificationsRoutes)
  },
  {
    path: 'services',
    loadChildren: () => import('./features/services/services.routes').then(m => m.servicesRoutes)
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.routes').then(m => m.contactRoutes)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];