import { ClinicSettings, Service } from '@/types';

export const DEFAULT_CLINIC_SETTINGS: ClinicSettings = {
  clinicName: 'Consultorio de Especialidades y Salud Integral',
  category: 'Medicina y Salud',
  phone: '5512345678',
  whatsappNumber: '525512345678',
  bankName: 'BBVA Bancomer',
  clabe: '012180015487920145',
  accountHolder: 'Dra. María Elena Ramos / Medicina y Salud',
  depositPercentage: 50,
  openHours: {
    start: '09:00',
    end: '20:00',
    daysOpen: [1, 2, 3, 4, 5, 6], // Lunes (1) a Sábado (6). Domingo (0) Cerrado.
  },
  blockedDates: [],
};

export const INITIAL_SERVICES: Service[] = [
  {
    id: '1',
    name: 'Consulta Médica / Terapia Individual',
    description: 'Evaluación clínica completa, diagnóstico y plan terapeutico personalizado.',
    durationMinutes: 60,
    price: 800,
    depositPercentage: 50,
    iconName: 'Stethoscope',
  },
  {
    id: '2',
    name: 'Terapia Psicológica / Acompañamiento',
    description: 'Sesión de psicoterapia individual para manejo del estrés, ansiedad y bienestar mental.',
    durationMinutes: 60,
    price: 900,
    depositPercentage: 50,
    iconName: 'Brain',
  },
  {
    id: '3',
    name: 'Cita de Seguimiento / Control',
    description: 'Revisión de avances, ajuste de tratamiento o prescripción médica.',
    durationMinutes: 30,
    price: 500,
    depositPercentage: 50,
    iconName: 'Activity',
  },
  {
    id: '4',
    name: 'Evaluación Especializada Inicial',
    description: 'Valoración integral de primera vez con historia clínica y diagnóstico detallado.',
    durationMinutes: 90,
    price: 1200,
    depositPercentage: 50,
    iconName: 'ClipboardCheck',
  },
];
