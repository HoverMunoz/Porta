import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { TranslateService } from '@ngx-translate/core';
import { PortfolioData, Skill, Project, Experience, Education, Certification, Service } from '../models/portfolio.interface';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly translate = inject(TranslateService);

  private translated(key: string): Observable<any> {
    return this.translate.stream(key);
  }

  private readonly data: PortfolioData = {
    profile: {
      name: 'Hover Yuseth Muñoz Rodríguez',
      title: 'Desarrollador de Software',
      location: 'Calarcá, Quindío, Colombia',
      bio: '',
      photo: 'assets/images/profile.jpg',
      github: 'https://github.com/HoverMunoz',
      linkedin: 'https://linkedin.com/in/hoverm',
      email: 'sb.e.hoveryusethmunoz@gmail.com',
      phone: '315 209 5243',
      phone2: '301 661 7894',
      availability: 'Open to opportunities',
      cvUrl: 'assets/cv/HoverMunoz_CV.pdf'
    },
    socialLinks: {
      github: 'https://github.com/HoverMunoz',
      linkedin: 'https://linkedin.com/in/hoverm',
      email: 'sb.e.hoveryusethmunoz@gmail.com'
    },
    skills: [
      // Frontend
      { id: '1', name: 'Angular', category: 'Frontend', level: 88, icon: 'fa fa-code', description: '', yearsOfExperience: 5 },
      { id: '2', name: 'React', category: 'Frontend', level: 50, icon: 'fa fa-code', description: '', yearsOfExperience: 1 },
      { id: '3', name: 'JavaScript', category: 'Frontend', level: 85, icon: 'fa fa-file-code-o', description: '', yearsOfExperience: 7 },
      { id: '4', name: 'TypeScript', category: 'Frontend', level: 80, icon: 'fa fa-code', description: '', yearsOfExperience: 5 },
      { id: '5', name: 'HTML5', category: 'Frontend', level: 90, icon: 'fa fa-html5', description: '', yearsOfExperience: 8 },
      { id: '6', name: 'CSS3', category: 'Frontend', level: 88, icon: 'fa fa-css3', description: '', yearsOfExperience: 8 },
      { id: '7', name: 'SCSS', category: 'Frontend', level: 80, icon: 'fa fa-code', description: '', yearsOfExperience: 5 },
      { id: '8', name: 'Bootstrap', category: 'Frontend', level: 85, icon: 'fa fa-th', description: '', yearsOfExperience: 6 },
      { id: '9', name: 'Responsive Design', category: 'Frontend', level: 85, icon: 'fa fa-mobile', description: '', yearsOfExperience: 6 },
      // Backend
      { id: '10', name: 'Java', category: 'Backend', level: 65, icon: 'fa fa-coffee', description: '', yearsOfExperience: 3 },
      { id: '11', name: 'PHP', category: 'Backend', level: 60, icon: 'fa fa-terminal', description: '', yearsOfExperience: 3 },
      { id: '12', name: 'Python', category: 'Backend', level: 45, icon: 'fa fa-cogs', description: '', yearsOfExperience: 1 },
      // Databases
      { id: '13', name: 'MySQL', category: 'Databases', level: 75, icon: 'fa fa-database', description: '', yearsOfExperience: 5 },
      { id: '14', name: 'SQL Server', category: 'Databases', level: 60, icon: 'fa fa-server', description: '', yearsOfExperience: 2 },
      { id: '15', name: 'Oracle', category: 'Databases', level: 65, icon: 'fa fa-database', description: '', yearsOfExperience: 2 },
      { id: '16', name: 'PL/SQL', category: 'Databases', level: 65, icon: 'fa fa-code', description: '', yearsOfExperience: 2 },
      // Tools
      { id: '17', name: 'Git', category: 'Tools', level: 75, icon: 'fa fa-git', description: '', yearsOfExperience: 5 },
      { id: '18', name: 'GitHub', category: 'Tools', level: 75, icon: 'fa fa-github', description: '', yearsOfExperience: 5 },
      { id: '19', name: 'Office 365', category: 'Tools', level: 80, icon: 'fa fa-building', description: '', yearsOfExperience: 6 },
      { id: '20', name: 'Windows', category: 'Tools', level: 85, icon: 'fa fa-windows', description: '', yearsOfExperience: 10 },
      { id: '21', name: 'CRM', category: 'Tools', level: 65, icon: 'fa fa-users', description: '', yearsOfExperience: 3 },
      { id: '22', name: 'ITSM', category: 'Tools', level: 60, icon: 'fa fa-cog', description: '', yearsOfExperience: 2 }
    ],
    softSkills: [
      'Resolución de problemas', 'Pensamiento analítico', 'Trabajo en equipo',
      'Comunicación efectiva', 'Aprendizaje continuo', 'Adaptabilidad',
      'Organización', 'Orientación a resultados', 'Responsabilidad'
    ],
    languages: [
      { language: 'Español', level: 'Nativo', description: '' },
      { language: 'Inglés', level: 'Intermedio (B1 - B2)', description: 'Capacidad para comprender documentación técnica y mantener comunicación profesional básica.' }
    ],
    professionalObjective: '',
    projects: [
      {
        id: '1',
        title: '',
        description: '',
        technologies: ['Java', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        githubUrl: '',
        date: '2019-06',
        status: 'completed',
        image: 'assets/images/projects/placeholder.png',
        imageAlt: '',
        featured: true
      },
      {
        id: '2',
        title: '',
        description: '',
        technologies: ['Java', 'HTML', 'CSS', 'JavaScript', 'Oracle', 'PL/SQL'],
        githubUrl: '',
        date: '2019-03',
        status: 'completed',
        image: 'assets/images/projects/placeholder.png',
        imageAlt: '',
        featured: true
      },
      {
        id: '3',
        title: '',
        description: '',
        technologies: ['Angular', 'JavaScript', 'Bootstrap', 'HTML', 'CSS', 'Git'],
        githubUrl: '',
        date: '2019-10',
        status: 'completed',
        image: 'assets/images/projects/placeholder.png',
        imageAlt: '',
        featured: true
      }
    ],
    experience: [
      {
        id: '1',
        company: '',
        position: '',
        location: 'Colombia (Remoto)',
        startDate: '2022-07',
        current: false,
        endDate: '2024-11',
        description: [],
        technologies: ['SQL', 'Windows', 'Office 365', 'ITSM'],
        achievements: []
      },
      {
        id: '2',
        company: '',
        position: '',
        location: 'Colombia',
        startDate: '2021-10',
        endDate: '2022-07',
        current: false,
        description: [],
        technologies: ['CRM'],
        achievements: []
      },
      {
        id: '3',
        company: '',
        position: '',
        location: 'Colombia',
        startDate: '2019-10',
        endDate: '2021-08',
        current: false,
        description: [],
        technologies: ['Angular', 'HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
        achievements: []
      },
      {
        id: '4',
        company: '',
        position: '',
        location: 'Colombia',
        startDate: '2019-01',
        endDate: '2019-07',
        current: false,
        description: [],
        technologies: ['SQL', 'Java'],
        achievements: []
      }
    ],
    education: [
      {
        id: '1',
        institution: '',
        degree: '',
        fieldOfStudy: 'Ingeniería de Sistemas',
        startDate: '2024',
        endDate: '2028',
        location: 'Colombia',
        achievements: []
      },
      {
        id: '2',
        institution: '',
        degree: '',
        fieldOfStudy: 'Programación de Software',
        startDate: '2018',
        endDate: '2019',
        location: 'Colombia',
        achievements: []
      },
      {
        id: '3',
        institution: '',
        degree: '',
        fieldOfStudy: 'Diseño e Integración Multimedia',
        startDate: '2016',
        endDate: '2017',
        location: 'Colombia',
        achievements: []
      }
    ],
    certifications: [
      {
        id: '1',
        name: '',
        issuer: 'Big School',
        date: '2025',
        credentialUrl: '',
        icon: 'fa fa-lightbulb-o',
        status: 'valid'
      },
      {
        id: '2',
        name: '',
        issuer: 'IngeLearn',
        date: '2025',
        credentialUrl: '',
        icon: 'fa fa-shield',
        status: 'valid'
      },
      {
        id: '3',
        name: '',
        issuer: 'Talento Tech',
        date: '2024',
        credentialUrl: '',
        icon: 'fa fa-code',
        status: 'valid'
      },
      {
        id: '4',
        name: '',
        issuer: 'SENA',
        date: '2021',
        credentialUrl: '',
        icon: 'fa fa-line-chart',
        status: 'valid'
      },
      {
        id: '5',
        name: '',
        issuer: 'SENA',
        date: '2020',
        credentialUrl: '',
        icon: 'fa fa-headphones',
        status: 'valid'
      },
      {
        id: '6',
        name: '',
        issuer: 'SENA',
        date: '2020',
        credentialUrl: '',
        icon: 'fa fa-database',
        status: 'valid'
      },
      {
        id: '7',
        name: '',
        issuer: 'SENA',
        date: '2019',
        credentialUrl: '',
        icon: 'fa fa-code',
        status: 'valid'
      }
    ],
    services: [
      {
        id: '1',
        title: '',
        description: '',
        icon: 'fa fa-laptop',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '2',
        title: '',
        description: '',
        icon: 'fa fa-globe',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '3',
        title: '',
        description: '',
        icon: 'fa fa-database',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '4',
        title: '',
        description: '',
        icon: 'fa fa-wrench',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '5',
        title: '',
        description: '',
        icon: 'fa fa-life-ring',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '6',
        title: '',
        description: '',
        icon: 'fa fa-server',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '7',
        title: '',
        description: '',
        icon: 'fa fa-bolt',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '8',
        title: '',
        description: '',
        icon: 'fa fa-rocket',
        price: '',
        duration: '',
        features: []
      },
      {
        id: '9',
        title: '',
        description: '',
        icon: 'fa fa-handshake-o',
        price: '',
        duration: '',
        features: []
      }
    ]
  };

  getPortfolioData(): Observable<PortfolioData> {
    return of(this.data);
  }

  getProfile(): Observable<PortfolioData['profile']> {
    return this.translated('profile').pipe(
      map(t => {
        if (!t || typeof t !== 'object') return this.data.profile;
        return {
          ...this.data.profile,
          name: t.name || this.data.profile.name,
          title: t.title || this.data.profile.title,
          bio: t.bio || this.data.profile.bio
        };
      })
    );
  }

  getSkills(): Observable<Skill[]> {
    return this.translated('skillsList').pipe(
      map(translated => {
        if (!translated || typeof translated !== 'object') return this.data.skills;
        return this.data.skills.map(skill => {
          const t = translated[skill.id];
          return t ? { ...skill, name: t.name || skill.name, description: t.description || skill.description } : skill;
        });
      })
    );
  }

  getSoftSkills(): Observable<string[]> {
    return this.translated('softSkills').pipe(
      map(t => (Array.isArray(t) && t.length) ? t : this.data.softSkills)
    );
  }

  getLanguages(): Observable<PortfolioData['languages']> {
    return this.translated('languages').pipe(
      map(t => {
        if (!t || typeof t !== 'object') return this.data.languages;
        const items: PortfolioData['languages'] = [];
        for (let i = 1; i <= 2; i++) {
          const lang = t[i.toString()];
          if (lang) items.push(lang);
        }
        return items.length ? items : this.data.languages;
      })
    );
  }

  getProfessionalObjective(): Observable<string> {
    return this.translated('professionalObjective').pipe(
      map(t => (typeof t === 'string' && t) ? t : this.data.professionalObjective)
    );
  }

  getProjects(): Observable<Project[]> {
    return this.translated('projects').pipe(
      map(translated => {
        if (!translated || typeof translated !== 'object') return this.data.projects;
        return this.data.projects.map(project => {
          const t = translated[project.id];
          return t ? {
            ...project,
            title: t.title || project.title,
            description: t.description || project.description,
            features: Array.isArray(t.features) ? t.features : project.features
          } : project;
        });
      })
    );
  }

  getFeaturedProjects(): Observable<Project[]> {
    return this.getProjects().pipe(
      map(projects => projects.filter(p => p.featured))
    );
  }

  getExperience(): Observable<Experience[]> {
    return this.translated('experience').pipe(
      map(translated => {
        if (!translated || typeof translated !== 'object') return this.data.experience;
        const base = this.data.experience;
        const items: Experience[] = base.map(exp => {
          const t = translated[exp.id];
          if (!t) return exp;
          return {
            ...exp,
            company: t.company || exp.company,
            position: t.position || exp.position,
            description: t.description || exp.description,
            technologies: t.technologies || exp.technologies
          };
        });
        const existingIds = new Set(base.map(e => e.id));
        Object.keys(translated).forEach(id => {
          if (existingIds.has(id)) return;
          const t = translated[id];
          if (!t || typeof t !== 'object') return;
          items.push({
            id,
            company: t.company || '',
            position: t.position || '',
            location: 'Bogotá, Colombia',
            startDate: '2018',
            endDate: '2019',
            current: false,
            description: t.description || [],
            technologies: t.technologies || [],
            achievements: []
          });
        });
        return items;
      })
    );
  }

  getEducation(): Observable<Education[]> {
    return this.translated('education').pipe(
      map(translated => {
        if (!translated || typeof translated !== 'object') return this.data.education;
        return this.data.education.map(edu => {
          const t = translated[edu.id];
          if (!t) return edu;
          return { ...edu, degree: t.title || edu.degree, institution: t.institution || edu.institution, achievements: [t.detail] };
        });
      })
    );
  }

  getCertifications(): Observable<Certification[]> {
    return this.translated('training').pipe(
      map(translated => {
        if (!translated || typeof translated !== 'object') return this.data.certifications;
        return this.data.certifications.map(cert => {
          const t = translated[cert.id];
          return t ? { ...cert, name: t.name || cert.name, issuer: t.issuer || cert.issuer } : cert;
        });
      })
    );
  }

  getTraining(): Observable<Certification[]> {
    return this.getCertifications();
  }

  getServices(): Observable<Service[]> {
    return this.translated('services').pipe(
      map(translated => {
        if (!translated || typeof translated !== 'object') return this.data.services;
        return this.data.services.map(svc => {
          const t = translated[svc.id];
          if (!t) return svc;
          return {
            ...svc,
            title: t.title || svc.title,
            description: t.description || svc.description,
            features: t.features || svc.features
          };
        });
      })
    );
  }

  getSocialLinks(): Observable<PortfolioData['socialLinks']> {
    return of(this.data.socialLinks);
  }
}
