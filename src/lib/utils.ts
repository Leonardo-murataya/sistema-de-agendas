import { Appointment, ClinicSettings } from '@/types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDateSpanish(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatTime12h(time24: string): string {
  if (!time24) return '';
  const [hourStr, minStr] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const period = hour >= 12 ? 'p. m.' : 'a. m.';
  if (hour === 0) hour = 12;
  else if (hour > 12) hour -= 12;
  return `${hour}:${minStr} ${period}`;
}

export interface TimeSlotOption {
  time: string; // "09:00"
  label: string; // "9:00 a.m."
  isAvailable: boolean;
  reason?: string;
}

export function generateTimeSlotsForDate(
  dateStr: string,
  appointments: Appointment[],
  settings: ClinicSettings
): TimeSlotOption[] {
  if (!dateStr) return [];

  const [year, month, day] = dateStr.split('-').map(Number);
  const selectedDate = new Date(year, month - 1, day);
  const dayOfWeek = selectedDate.getDay(); // 0=Sun, 1=Mon, ..., 6=Sat

  // Check if clinic is open on this day of week
  if (!settings.openHours.daysOpen.includes(dayOfWeek)) {
    return [];
  }

  // Check if date is blocked
  if (settings.blockedDates.includes(dateStr)) {
    return [];
  }

  const slots: TimeSlotOption[] = [];
  const startHour = parseInt(settings.openHours.start.split(':')[0], 10); // 9
  const endHour = parseInt(settings.openHours.end.split(':')[0], 10);     // 20 (8pm)

  for (let h = startHour; h < endHour; h++) {
    const time24 = `${h.toString().padStart(2, '0')}:00`;
    const label = formatTime12h(time24);

    // Check if slot is already taken by a pending or confirmed appointment
    const isBooked = appointments.some(
      (app) =>
        app.date === dateStr &&
        app.timeSlot === time24 &&
        (app.status === 'confirmed' || app.status === 'pending_payment')
    );

    slots.push({
      time: time24,
      label,
      isAvailable: !isBooked,
      reason: isBooked ? 'Horario reservado' : undefined,
    });
  }

  return slots;
}

export function buildWhatsAppConfirmationUrl(
  appointment: Appointment,
  settings: ClinicSettings
): string {
  const phone = settings.whatsappNumber.replace(/\D/g, '');
  const message = `Hola, mi nombre es *${appointment.patientName}*. He agendado una cita:

📌 *Cita:* ${appointment.serviceName}
📅 *Fecha:* ${formatDateSpanish(appointment.date)}
⏰ *Hora:* ${formatTime12h(appointment.timeSlot)}
💵 *Costo Total:* ${formatCurrency(appointment.totalPrice)}
💳 *Anticipo Realizado (50%):* ${formatCurrency(appointment.depositAmount)}
${appointment.paymentReference ? `🔢 *Folio/Ref:* ${appointment.paymentReference}` : ''}

Adjunto mi comprobante de transferencia para la confirmación. ¡Muchas gracias!`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
