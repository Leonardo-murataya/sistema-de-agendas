export type AppointmentStatus = 'pending_payment' | 'confirmed' | 'completed' | 'cancelled';

export interface Service {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  depositPercentage: number;
  iconName: string;
}

export interface Appointment {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. "09:00"
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  notes?: string;
  totalPrice: number;
  depositAmount: number;
  paymentProofUrl?: string;
  paymentReference?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface ClinicSettings {
  clinicName: string;
  category: string;
  phone: string;
  whatsappNumber: string;
  bankName: string;
  clabe: string;
  accountHolder: string;
  depositPercentage: number; // default 50
  openHours: {
    start: string; // "09:00"
    end: string;   // "20:00"
    daysOpen: number[]; // 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat (0=Sun closed)
  };
  blockedDates: string[]; // YYYY-MM-DD
}
