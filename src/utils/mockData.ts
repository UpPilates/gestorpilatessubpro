import { faker } from '@faker-js/faker';
import { Student, Plan, Enrollment, Attendance, Payment, Room, Professional } from '../types';

faker.locale = 'pt_BR';

export const generateMockStudents = (count: number = 20): Student[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: `student-${index + 1}`,
    studioId: 'studio-1',
    name: faker.person.fullName(),
    dateOfBirth: faker.date.between({ from: '1960-01-01', to: '2005-01-01' }),
    phone: faker.phone.number('(##) #####-####'),
    email: faker.internet.email(),
    pilatesAnniversary: faker.date.between({ from: '2020-01-01', to: '2024-12-31' }),
    createdAt: faker.date.recent({ days: 30 })
  }));
};

export const generateMockPlans = (): Plan[] => [
  {
    id: 'plan-1',
    studioId: 'studio-1',
    name: 'Plano Mensal',
    durationDays: 30,
    price: 280,
    description: 'Plano mensal com 8 aulas',
    createdAt: new Date()
  },
  {
    id: 'plan-2',
    studioId: 'studio-1',
    name: 'Plano Trimestral',
    durationDays: 90,
    price: 750,
    description: 'Plano trimestral com 24 aulas',
    createdAt: new Date()
  },
  {
    id: 'plan-3',
    studioId: 'studio-1',
    name: 'Plano Semestral',
    durationDays: 180,
    price: 1400,
    description: 'Plano semestral com 48 aulas',
    createdAt: new Date()
  }
];

export const generateMockRooms = (): Room[] => [
  {
    id: 'room-1',
    studioId: 'studio-1',
    name: 'Sala Principal',
    capacity: 6,
    operatingHours: [],
    createdAt: new Date()
  },
  {
    id: 'room-2',
    studioId: 'studio-1',
    name: 'Sala de Aparelhos',
    capacity: 4,
    operatingHours: [],
    createdAt: new Date()
  }
];

export const generateMockProfessionals = (): Professional[] => [
  {
    id: 'prof-1',
    studioId: 'studio-1',
    name: 'Ana Silva',
    phone: '(11) 99999-1111',
    email: 'ana@studio.com',
    specialty: 'Pilates Clássico',
    createdAt: new Date()
  },
  {
    id: 'prof-2',
    studioId: 'studio-1',
    name: 'Carlos Santos',
    phone: '(11) 99999-2222',
    email: 'carlos@studio.com',
    specialty: 'Pilates Contemporâneo',
    createdAt: new Date()
  }
];
