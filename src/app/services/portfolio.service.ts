import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PortfolioData, Skill, Project, Experience, Education, Certification, Service } from '../models/portfolio.interface';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {

  private readonly data: PortfolioData = {
    profile: {
      name: 'Porta',
      title: 'Senior Software Engineer',
      location: 'Remote / Worldwide',
      bio: 'Desarrollador de software con más de 8 años de experiencia creando aplicaciones web escalables. Apasionado por la arquitectura limpia, el código de calidad y el diseño retro gaming. Especializado en Angular, TypeScript y tecnologías cloud-native.',
      photo: 'assets/images/profile.jpg',
      github: 'https://github.com/porta',
      linkedin: 'https://linkedin.com/in/porta',
      twitter: 'https://twitter.com/porta',
      email: 'hello@porta.dev',
      phone: '+1 (555) 123-4567',
      availability: 'Open to opportunities'
    },
    socialLinks: {
      github: 'https://github.com/porta',
      linkedin: 'https://linkedin.com/in/porta',
      twitter: 'https://twitter.com/porta',
      email: 'hello@porta.dev'
    },
    skills: [
      { id: '1', name: 'Angular', category: 'Frontend', level: 95, icon: 'fa-brands fa-angular', description: 'Expert in Angular 2+, including standalone components, signals, and state management', yearsOfExperience: 7 },
      { id: '2', name: 'TypeScript', category: 'Languages', level: 95, icon: 'fa-brands fa-typescript', description: 'Strong typing, generics, advanced patterns, and strict mode', yearsOfExperience: 7 },
      { id: '3', name: 'React', category: 'Frontend', level: 80, icon: 'fa-brands fa-react', description: 'Hooks, context API, Next.js, and server components', yearsOfExperience: 4 },
      { id: '4', name: 'Node.js', category: 'Backend', level: 85, icon: 'fa-brands fa-node-js', description: 'REST APIs, microservices, Express, NestJS, and serverless', yearsOfExperience: 6 },
      { id: '5', name: 'Python', category: 'Languages', level: 75, icon: 'fa-brands fa-python', description: 'Django, FastAPI, data processing, and automation scripts', yearsOfExperience: 4 },
      { id: '6', name: 'Docker', category: 'DevOps', level: 80, icon: 'fa-brands fa-docker', description: 'Containerization, multi-stage builds, Docker Compose, and orchestration', yearsOfExperience: 5 },
      { id: '7', name: 'PostgreSQL', category: 'Backend', level: 85, icon: 'fa-solid fa-database', description: 'Database design, query optimization, migrations, and replication', yearsOfExperience: 6 },
      { id: '8', name: 'RxJS', category: 'Frontend', level: 90, icon: 'fa-solid fa-random', description: 'Reactive programming, operators, subjects, and state management', yearsOfExperience: 6 },
      { id: '9', name: 'AWS', category: 'DevOps', level: 75, icon: 'fa-brands fa-aws', description: 'Lambda, S3, DynamoDB, ECS, CloudFormation, and CI/CD pipelines', yearsOfExperience: 5 },
      { id: '10', name: 'CSS/SCSS', category: 'Frontend', level: 90, icon: 'fa-brands fa-css3-alt', description: 'Animations, responsive design, CSS Grid, Flexbox, and preprocessors', yearsOfExperience: 8 },
      { id: '11', name: 'GraphQL', category: 'Backend', level: 70, icon: 'fa-solid fa-project-diagram', description: 'Apollo, schema design, resolvers, and real-time subscriptions', yearsOfExperience: 3 },
      { id: '12', name: 'Git', category: 'Tools', level: 90, icon: 'fa-brands fa-git-alt', description: 'Version control, branching strategies, code review, and CI integration', yearsOfExperience: 8 }
    ],
    projects: [
      {
        id: '1',
        title: 'Retro Dashboard',
        description: 'A real-time monitoring dashboard with retro gaming aesthetics. Features live metrics, interactive charts, and a nostalgic CRT monitor effect.',
        technologies: ['Angular', 'TypeScript', 'SCSS', 'RxJS', 'D3.js', 'WebSocket'],
        githubUrl: 'https://github.com/porta/retro-dashboard',
        demoUrl: 'https://retro-dashboard.porta.dev',
        date: '2025-08-15',
        status: 'completed',
        image: 'assets/images/projects/retro-dashboard.png',
        imageAlt: 'Retro Dashboard screenshot',
        featured: true
      },
      {
        id: '2',
        title: 'Synthwave E-Commerce',
        description: 'Full-featured e-commerce platform with synthwave design. Includes product catalog, cart, checkout, and admin panel.',
        technologies: ['React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind'],
        githubUrl: 'https://github.com/porta/synthwave-ecommerce',
        demoUrl: 'https://synthwave-shop.porta.dev',
        date: '2025-03-20',
        status: 'completed',
        image: 'assets/images/projects/synthwave-ecommerce.png',
        imageAlt: 'Synthwave E-Commerce screenshot',
        featured: true
      },
      {
        id: '3',
        title: 'Pixel CI/CD',
        description: 'A CI/CD pipeline visualizer with pixel art graphics. Monitor builds, deployments, and infrastructure in real-time.',
        technologies: ['Node.js', 'TypeScript', 'React', 'Docker', 'GitHub Actions', 'WebSocket'],
        githubUrl: 'https://github.com/porta/pixel-cicd',
        demoUrl: 'https://pixel-cicd.porta.dev',
        date: '2024-11-10',
        status: 'completed',
        image: 'assets/images/projects/pixel-cicd.png',
        imageAlt: 'Pixel CI/CD screenshot',
        featured: true
      },
      {
        id: '4',
        title: 'Porta Portfolio',
        description: 'This very portfolio! A professional showcase with retro gaming and synthwave aesthetics.',
        technologies: ['Angular', 'TypeScript', 'SCSS', 'GSAP', 'Bootstrap 5'],
        githubUrl: 'https://github.com/porta/porta',
        demoUrl: 'https://porta.dev',
        date: '2026-07-01',
        status: 'in-progress',
        image: 'assets/images/projects/porta-portfolio.png',
        imageAlt: 'Porta Portfolio screenshot',
        featured: true
      },
      {
        id: '5',
        title: 'Code Arena',
        description: 'Real-time competitive coding platform with multiplayer support. Complete with matchmaking, leaderboards, and chat.',
        technologies: ['Angular', 'Node.js', 'Socket.io', 'Redis', 'MongoDB', 'Docker'],
        githubUrl: 'https://github.com/porta/code-arena',
        date: '2026-01-05',
        status: 'in-progress',
        image: 'assets/images/projects/code-arena.png',
        imageAlt: 'Code Arena screenshot',
        featured: false
      }
    ],
    experience: [
      {
        id: '1',
        company: 'TechCorp Inc.',
        position: 'Senior Software Engineer',
        location: 'San Francisco, CA (Remote)',
        startDate: '2022-03-01',
        current: true,
        description: [
          'Lead development of the next-generation dashboard platform serving 50K+ users',
          'Architected micro-frontend system using Angular Module Federation',
          'Mentored 5 junior developers through structured code reviews and pair programming',
          'Reduced application bundle size by 40% through code splitting and lazy loading'
        ],
        technologies: ['Angular', 'TypeScript', 'RxJS', 'Node.js', 'AWS', 'Docker'],
        achievements: [
          'Received "Engineering Excellence" award Q4 2023',
          'Led migration from Angular 12 to 19 affecting 200+ components',
          'Designed and implemented CI/CD pipeline reducing deployment time by 60%'
        ]
      },
      {
        id: '2',
        company: 'StartupXYZ',
        position: 'Full Stack Developer',
        location: 'New York, NY',
        startDate: '2019-06-01',
        endDate: '2022-02-28',
        current: false,
        description: [
          'Built and maintained the core SaaS product from MVP to production with 10K+ users',
          'Developed RESTful APIs using Node.js and Express with PostgreSQL',
          'Implemented real-time features using WebSockets and Server-Sent Events',
          'Created comprehensive component library used across 3 product lines'
        ],
        technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
        achievements: [
          'Early employee #5 — contributed to successful Series A funding',
          'Reduced page load time by 55% through performance optimization',
          'Built automated testing suite achieving 90% code coverage'
        ]
      },
      {
        id: '3',
        company: 'WebAgency Pro',
        position: 'Frontend Developer',
        location: 'Austin, TX',
        startDate: '2017-03-01',
        endDate: '2019-05-31',
        current: false,
        description: [
          'Delivered 20+ client projects using Angular and React',
          'Implemented responsive designs and accessibility standards (WCAG 2.1)',
          'Built internal tools and reusable component library'
        ],
        technologies: ['Angular', 'React', 'SCSS', 'Bootstrap', 'JavaScript'],
        achievements: [
          'Achieved 98% client satisfaction score across all projects',
          'Won "Developer of the Year" award in 2018'
        ]
      }
    ],
    education: [
      {
        id: '1',
        institution: 'University of Technology',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science',
        startDate: '2013-09-01',
        endDate: '2017-06-30',
        location: 'Boston, MA',
        gpa: '3.8',
        achievements: [
          'Dean\'s List all semesters',
          'Senior thesis on reactive programming patterns',
          'ACM Programming Contest finalist'
        ]
      }
    ],
    certifications: [
      {
        id: '1',
        name: 'AWS Solutions Architect – Professional',
        issuer: 'Amazon Web Services',
        date: '2024-03-15',
        credentialUrl: 'https://aws.amazon.com/certification/',
        icon: 'fa-brands fa-aws',
        status: 'current'
      },
      {
        id: '2',
        name: 'Angular Certified Developer',
        issuer: 'Google',
        date: '2023-08-20',
        credentialUrl: 'https://angular.dev/certification',
        icon: 'fa-brands fa-angular',
        status: 'current'
      },
      {
        id: '3',
        name: 'Node.js Certified Developer',
        issuer: 'OpenJS Foundation',
        date: '2023-05-10',
        credentialUrl: 'https://openjsf.org/certification',
        icon: 'fa-brands fa-node-js',
        status: 'current'
      },
      {
        id: '4',
        name: 'Google Cloud Professional',
        issuer: 'Google Cloud',
        date: '2022-11-01',
        expirationDate: '2025-11-01',
        credentialUrl: 'https://cloud.google.com/certification',
        icon: 'fa-brands fa-google',
        status: 'valid'
      }
    ],
    services: [
      {
        id: '1',
        title: 'Web Development',
        description: 'Full-stack web applications built with modern frameworks. From concept to deployment, I deliver production-ready solutions.',
        icon: 'fa-solid fa-code',
        price: 'Starting at $5,000',
        duration: '2-6 weeks',
        features: ['Custom architecture design', 'Responsive UI', 'RESTful APIs', 'Database design', 'CI/CD setup', 'Documentation']
      },
      {
        id: '2',
        title: 'Technical Consulting',
        description: 'Expert guidance on architecture, technology stack, and best practices for your projects.',
        icon: 'fa-solid fa-lightbulb',
        price: '$150/hour',
        duration: 'Ongoing',
        features: ['Code review', 'Architecture review', 'Tech stack advice', 'Performance audit', 'Security assessment', 'Team training']
      },
      {
        id: '3',
        title: 'UI/UX Implementation',
        description: 'Pixel-perfect implementation of designs with attention to animation, accessibility and performance.',
        icon: 'fa-solid fa-paint-brush',
        price: 'Starting at $3,000',
        duration: '1-4 weeks',
        features: ['Component library', 'Animation system', 'Responsive design', 'Accessibility (WCAG)', 'Design system', 'Style guide']
      }
    ]
  };

  getPortfolioData(): Observable<PortfolioData> {
    return of(this.data);
  }

  getProfile(): Observable<PortfolioData['profile']> {
    return of(this.data.profile);
  }

  getSkills(): Observable<Skill[]> {
    return of(this.data.skills);
  }

  getProjects(): Observable<Project[]> {
    return of(this.data.projects);
  }

  getFeaturedProjects(): Observable<Project[]> {
    return of(this.data.projects.filter(p => p.featured));
  }

  getExperience(): Observable<Experience[]> {
    return of(this.data.experience);
  }

  getEducation(): Observable<Education[]> {
    return of(this.data.education);
  }

  getCertifications(): Observable<Certification[]> {
    return of(this.data.certifications);
  }

  getServices(): Observable<Service[]> {
    return of(this.data.services);
  }

  getSocialLinks(): Observable<PortfolioData['socialLinks']> {
    return of(this.data.socialLinks);
  }
}