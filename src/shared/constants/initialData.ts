import { type CVData } from '@/shared/types/cv';

/**
 * Datos iniciales de ejemplo para un CV
 */
export const initialCVData: CVData = {
  id: 'new-cv',
  templateId: 'modern-professional',
  personalInfo: {
    firstName: 'Juan',
    lastName: 'Pérez',
    title: 'Desarrollador Full Stack',
    email: 'juan.perez@email.com',
    phone: '+34 600 000 000',
    location: 'Madrid, España',
    linkedin: 'linkedin.com/in/juanperez',
    github: 'github.com/juanperez',
  },
  summary:
    'Desarrollador Full Stack con 5 años de experiencia en la creación de aplicaciones web escalables y de alto rendimiento. Especializado en React, Node.js y cloud computing.',
  experience: [
    {
      id: '1',
      company: 'Tech Solutions S.L.',
      position: 'Senior Developer',
      startDate: '2021-03',
      isCurrent: true,
      location: 'Madrid, España',
      description:
        'Desarrollo de aplicaciones web con React y Node.js. Liderazgo de equipo de 4 desarrolladores.',
      achievements: [
        'Reducción del tiempo de carga en un 40%',
        'Implementación de arquitectura de microservicios',
      ],
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      startDate: '2019-01',
      endDate: '2021-02',
      isCurrent: false,
      location: 'Barcelona, España',
      description: 'Desarrollo de MVP y escalado de plataforma SaaS.',
      achievements: ['Alcanzados 10,000 usuarios activos', 'Stack completo: React, Node.js, PostgreSQL'],
    },
  ],
  education: [
    {
      id: '1',
      institution: 'Universidad Politécnica de Madrid',
      degree: 'Grado',
      field: 'Ingeniería Informática',
      startDate: '2014-09',
      endDate: '2018-06',
      isCurrent: false,
      location: 'Madrid, España',
      grade: 'Notable',
    },
  ],
  skills: [
    { id: '1', name: 'React', level: 'expert', category: 'Frontend' },
    { id: '2', name: 'TypeScript', level: 'expert', category: 'Frontend' },
    { id: '3', name: 'Node.js', level: 'advanced', category: 'Backend' },
    { id: '4', name: 'PostgreSQL', level: 'advanced', category: 'Database' },
    { id: '5', name: 'Docker', level: 'intermediate', category: 'DevOps' },
    { id: '6', name: 'AWS', level: 'intermediate', category: 'Cloud' },
  ],
  languages: [
    { id: '1', name: 'Español', level: 'native' },
    { id: '2', name: 'Inglés', level: 'advanced' },
  ],
  certifications: [
    {
      id: '1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2023-06',
    },
  ],
  metadata: {
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: '1.0.0',
  },
};
