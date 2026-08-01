'use client';

import React from 'react';
import { User, Phone, Mail, FileText } from 'lucide-react';

interface PatientFormProps {
  patientName: string;
  setPatientName: (val: string) => void;
  patientPhone: string;
  setPatientPhone: (val: string) => void;
  patientEmail: string;
  setPatientEmail: (val: string) => void;
  notes: string;
  setNotes: (val: string) => void;
}

export function PatientForm({
  patientName,
  setPatientName,
  patientPhone,
  setPatientPhone,
  patientEmail,
  setPatientEmail,
  notes,
  setNotes,
}: PatientFormProps) {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Datos del Paciente
        </h2>
        <p className="text-slate-400 text-sm">
          Ingresa tus datos de contacto para la confirmación de la cita y la entrega de recordatorios.
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8 rounded-2xl max-w-2xl mx-auto space-y-4">
        {/* Nombre completo */}
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-1.5 flex items-center gap-2">
            <User className="w-4 h-4 text-teal-400" />
            Nombre y Apellido Completo *
          </label>
          <input
            type="text"
            required
            placeholder="Ej. María Josefa López"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-sm"
          />
        </div>

        {/* Celular / WhatsApp */}
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-1.5 flex items-center gap-2">
            <Phone className="w-4 h-4 text-teal-400" />
            Teléfono Celular (WhatsApp) *
          </label>
          <input
            type="tel"
            required
            placeholder="Ej. 5512345678"
            value={patientPhone}
            onChange={(e) => setPatientPhone(e.target.value)}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-sm"
          />
        </div>

        {/* Correo Electrónico */}
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-1.5 flex items-center gap-2">
            <Mail className="w-4 h-4 text-teal-400" />
            Correo Electrónico *
          </label>
          <input
            type="email"
            required
            placeholder="ejemplo@correo.com"
            value={patientEmail}
            onChange={(e) => setPatientEmail(e.target.value)}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-sm"
          />
        </div>

        {/* Notas adicionales */}
        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-1.5 flex items-center gap-2">
            <FileText className="w-4 h-4 text-teal-400" />
            Motivo de Consulta o Comentarios (Opcional)
          </label>
          <textarea
            rows={3}
            placeholder="Describe brevemente tus síntomas o el motivo de tu reservación..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all text-sm"
          />
        </div>
      </div>
    </div>
  );
}
