'use client';

import React from 'react';
import { Clock, ShieldAlert, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-800 bg-slate-950/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Horarios de Atención */}
        <div className="glass-card p-5 rounded-2xl">
          <h3 className="text-white font-semibold text-base flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-teal-400" />
            Horario de Atención
          </h3>
          <ul className="space-y-1.5 text-sm">
            <li className="flex justify-between border-b border-slate-800/80 pb-1">
              <span>Lunes a Sábado:</span>
              <span className="font-medium text-emerald-400">9:00 a. m. - 8:00 p. m.</span>
            </li>
            <li className="flex justify-between pt-1">
              <span>Domingo:</span>
              <span className="font-medium text-rose-400">Cerrado</span>
            </li>
          </ul>
        </div>

        {/* Políticas de Citas y Anticipos */}
        <div className="glass-card p-5 rounded-2xl">
          <h3 className="text-white font-semibold text-base flex items-center gap-2 mb-3">
            <ShieldAlert className="w-5 h-5 text-amber-400" />
            Política de Anticipo (50%)
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Para garantizar la disponibilidad del horario y evitar inasistencias, toda reservación requiere la confirmación previa mediante un **anticipo del 50%** del costo de la consulta.
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs text-teal-300">
            <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
            <span>Cancelaciones requeridas con 24h de anticipación.</span>
          </div>
        </div>

        {/* Datos de Contacto */}
        <div className="glass-card p-5 rounded-2xl">
          <h3 className="text-white font-semibold text-base flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-cyan-400" />
            Consultorio & Ubicación
          </h3>
          <p className="text-xs text-slate-300 mb-2">
            Medicina y Salud Integral • Atención Profesional
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Phone className="w-4 h-4 text-teal-400" />
            <span>WhatsApp Consultorio: +52 55 1234 5678</span>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-900 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Sistema de Agendas y Citas Médicas. Desarrollado con Next.js y Supabase.
      </div>
    </footer>
  );
}
