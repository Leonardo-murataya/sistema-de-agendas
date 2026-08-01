import { Appointment, AppointmentStatus, ClinicSettings, Service } from '@/types';
import { DEFAULT_CLINIC_SETTINGS, INITIAL_SERVICES } from './constants';
import { isSupabaseConfigured, supabase } from './supabase';

const LOCAL_STORAGE_APPOINTMENTS_KEY = 'agendas_medicas_appointments_v1';
const LOCAL_STORAGE_SETTINGS_KEY = 'agendas_medicas_settings_v1';

// Seed initial data for local demonstration
const INITIAL_DEMO_APPOINTMENTS: Appointment[] = [
  {
    id: 'demo-1',
    serviceId: '1',
    serviceName: 'Consulta Médica / Terapia Individual',
    date: new Date().toISOString().split('T')[0], // Hoy
    timeSlot: '10:00',
    patientName: 'Carlos Mendoza',
    patientPhone: '5589123456',
    patientEmail: 'carlos.mendoza@example.com',
    notes: 'Primer consulta de valoración.',
    totalPrice: 800,
    depositAmount: 400,
    paymentReference: 'REF-884201',
    paymentProofUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    serviceId: '2',
    serviceName: 'Terapia Psicológica / Acompañamiento',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Mañana
    timeSlot: '16:00',
    patientName: 'Laura Fernández',
    patientPhone: '5577665544',
    patientEmail: 'laura.f@example.com',
    notes: 'Seguimiento por ansiedad laboral.',
    totalPrice: 900,
    depositAmount: 450,
    paymentReference: 'TRANSFER-90412',
    status: 'pending_payment',
    createdAt: new Date().toISOString(),
  },
];

export async function fetchAppointments(): Promise<Appointment[]> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error cargando citas de Supabase:', error);
      } else if (data) {
        return data.map((item) => ({
          id: item.id,
          serviceId: item.service_id,
          serviceName: item.service_name,
          date: item.date,
          timeSlot: item.time_slot,
          patientName: item.patient_name,
          patientPhone: item.patient_phone,
          patientEmail: item.patient_email,
          notes: item.notes,
          totalPrice: Number(item.total_price),
          depositAmount: Number(item.deposit_amount),
          paymentProofUrl: item.payment_proof_url,
          paymentReference: item.payment_reference,
          status: item.status as AppointmentStatus,
          createdAt: item.created_at,
        }));
      }
    } catch (e) {
      console.warn('Fallback a LocalStorage:', e);
    }
  }

  // Fallback LocalStorage
  if (typeof window !== 'undefined') {
    const local = localStorage.getItem(LOCAL_STORAGE_APPOINTMENTS_KEY);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error('Error parseando citas locales:', e);
      }
    }
    // Guardar demo por primera vez
    localStorage.setItem(LOCAL_STORAGE_APPOINTMENTS_KEY, JSON.stringify(INITIAL_DEMO_APPOINTMENTS));
    return INITIAL_DEMO_APPOINTMENTS;
  }

  return INITIAL_DEMO_APPOINTMENTS;
}

export async function saveAppointment(
  appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>
): Promise<Appointment> {
  const newAppointment: Appointment = {
    ...appointmentData,
    id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `app-${Date.now()}`,
    status: 'pending_payment',
    createdAt: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const { data, error } = await supabase
        .from('appointments')
        .insert([
          {
            service_id: newAppointment.serviceId,
            service_name: newAppointment.serviceName,
            date: newAppointment.date,
            time_slot: newAppointment.timeSlot,
            patient_name: newAppointment.patientName,
            patient_phone: newAppointment.patientPhone,
            patient_email: newAppointment.patientEmail,
            notes: newAppointment.notes,
            total_price: newAppointment.totalPrice,
            deposit_amount: newAppointment.depositAmount,
            payment_proof_url: newAppointment.paymentProofUrl,
            payment_reference: newAppointment.paymentReference,
            status: newAppointment.status,
          },
        ])
        .select()
        .single();

      if (!error && data) {
        newAppointment.id = data.id;
      }
    } catch (e) {
      console.warn('Error guardando en Supabase, guardando en local:', e);
    }
  }

  // Actualizar LocalStorage también
  if (typeof window !== 'undefined') {
    const current = await fetchAppointments();
    const updated = [newAppointment, ...current];
    localStorage.setItem(LOCAL_STORAGE_APPOINTMENTS_KEY, JSON.stringify(updated));
  }

  return newAppointment;
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus
): Promise<boolean> {
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('appointments')
        .update({ status })
        .eq('id', id);

      if (error) console.error('Error actualizando estado en Supabase:', error);
    } catch (e) {
      console.warn('Error en Supabase:', e);
    }
  }

  if (typeof window !== 'undefined') {
    const current = await fetchAppointments();
    const updated = current.map((app) => (app.id === id ? { ...app, status } : app));
    localStorage.setItem(LOCAL_STORAGE_APPOINTMENTS_KEY, JSON.stringify(updated));
  }

  return true;
}

export async function fetchClinicSettings(): Promise<ClinicSettings> {
  if (typeof window !== 'undefined') {
    const local = localStorage.getItem(LOCAL_STORAGE_SETTINGS_KEY);
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        console.error('Error parseando configuración:', e);
      }
    }
  }
  return DEFAULT_CLINIC_SETTINGS;
}

export async function saveClinicSettings(settings: ClinicSettings): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCAL_STORAGE_SETTINGS_KEY, JSON.stringify(settings));
  }
}
