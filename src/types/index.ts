export interface Studio {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  createdAt: Date;
}

export interface Room {
  id: string;
  studioId: string;
  name: string;
  capacity: number;
  operatingHours: OperatingHours[];
  createdAt: Date;
}

export interface OperatingHours {
  id: string;
  roomId: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  startTime: string; // "08:00"
  endTime: string; // "18:00"
  maxStudents: number;
}

export interface Professional {
  id: string;
  studioId: string;
  name: string;
  phone: string;
  email: string;
  specialty: string;
  createdAt: Date;
}

export interface Student {
  id: string;
  studioId: string;
  name: string;
  dateOfBirth: Date;
  phone: string;
  email?: string;
  pilatesAnniversary: Date;
  createdAt: Date;
}

export interface Plan {
  id: string;
  studioId: string;
  name: string;
  durationDays: number;
  price: number;
  description?: string;
  createdAt: Date;
}

export interface Enrollment {
  id: string;
  studentId: string;
  planId: string;
  roomId: string;
  professionalId: string;
  startDate: Date;
  endDate: Date;
  schedule: ClassSchedule[];
  status: 'active' | 'canceled';
  createdAt: Date;
}

export interface ClassSchedule {
  id: string;
  enrollmentId: string;
  dayOfWeek: number;
  time: string;
}

export interface Attendance {
  id: string;
  enrollmentId: string;
  classDate: Date;
  status: 'present' | 'absent' | 'canceled';
  makeupScheduled?: Date;
  createdAt: Date;
}

export interface Payment {
  id: string;
  enrollmentId: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'paid' | 'due_soon' | 'overdue';
  createdAt: Date;
}

export interface AccountPayable {
  id: string;
  studioId: string;
  description: string;
  amount: number;
  dueDate: Date;
  paidDate?: Date;
  status: 'paid' | 'pending' | 'overdue';
  category: string;
  createdAt: Date;
}
