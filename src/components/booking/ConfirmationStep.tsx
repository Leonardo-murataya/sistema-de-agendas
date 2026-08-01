'use client';

import React from 'react';
import { Appointment, ClinicSettings } from '@/types';
import { buildWhatsAppConfirmationUrl, formatCurrency, formatDateSpanish, formatTime12h } from '@/lib/utils';
import { CheckCircle2, MessageCircle, Calendar, Clock, User, ShieldCheck, Download, Home } from 'lucide-react';
import Link from 'next/link';

interface ConfirmationStepProps {
  appointment: Appointment;
  settings: ClinicSettings;
  onReset: () => void;
}

export function ConfirmationStep({
  appointment,
  settings,
  onReset,
}: ConfirmationStepProps) {
  const whatsappUrl = buildWhatsAppConfirmationUrl(appointment, settings);

  return (
    <div className="space-y-6 max-w-2xl mx-auto text-center">
      
      {/* Animated Success Badge */}
      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-bounce">
          <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-black text-white">¡Solicitud de Cita Registrada!</h2>
        <p className="text-slate-300 text-sm mt-2 max-w-md mx-auto">
          Hemos apartado tu lugar. Envía tu comprobante vía WhatsApp para la validación final del consultorio.
        </p>
      </div>

      {/* Confirmation Voucher Ticket */}
      <div className="glass-card p-6 rounded-3xl border-2 border-teal-500/30 text-left relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 bg-gradient-to-r from-teal-500 to-emerald-500 text-slate-950 text-[10px] font-extrabold px-4 py-1.5 uppercase tracking-wider rounded-bl-xl shadow-md">
          Folio: #{appointment.id.slice(0, 8).toUpperCase()}
        </div>

        <div className="border-b border-slate-800 pb-4">
          <h3 className="text-xl font-bold text-white">{appointment.serviceName}</h3>
          <p className="text-xs text-teal-400 font-medium">{settings.clinicName}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-teal-400">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Fecha Agendada:</span>
              <span className="font-semibold text-white capitalize">{formatDateSpanish(appointment.date)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-teal-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Horario:</span>
              <span className="font-semibold text-white">{formatTime12h(appointment.timeSlot)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-teal-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Paciente:</span>
              <span className="font-semibold text-white">{appointment.patientName}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-slate-800 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Anticipo Registrado:</span>
              <span className="font-bold text-emerald-400">{formatCurrency(appointment.depositAmount)}</span>
            </div>
          </div>
        </div>

        {appointment.paymentReference && (
          <div className="pt-3 border-t border-slate-800 text-xs text-slate-300">
            <span className="text-slate-400">Referencia de Pago:</span>{' '}
            <span className="font-mono text-teal-300 font-bold">{appointment.paymentReference}</span>
          </div>
        )}
      </div>

      {/* Call to action button: Send to WhatsApp */}
      <div className="space-y-3 pt-2">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-3 transform active:scale-98"
        >
          <MessageCircle className="w-6 h-6 stroke-[2.5]" />
          <span>Enviar Confirmación por WhatsApp al Consultorio</span>
        </a>

        <button
          type="button"
          onClick={onReset}
          className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all flex items-center justify-center gap-2 border border-slate-700"
        >
          <Home className="w-4 h-4" />
          <span>Agendar Otra Cita</span>
        </button>
      </div>

    </div>
  );
}
