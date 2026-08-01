'use client';

import React from 'react';
import { Appointment, ClinicSettings } from '@/types';
import { formatDateSpanish, generateTimeSlotsForDate } from '@/lib/utils';
import { Calendar, Clock, AlertCircle, CheckCircle } from 'lucide-react';

interface TimeSlotPickerProps {
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (date: string) => void;
  selectedTimeSlot: string | null;
  onSelectTimeSlot: (timeSlot: string) => void;
  appointments: Appointment[];
  settings: ClinicSettings;
}

export function TimeSlotPicker({
  selectedDate,
  onSelectDate,
  selectedTimeSlot,
  onSelectTimeSlot,
  appointments,
  settings,
}: TimeSlotPickerProps) {
  // Get minimum date (Today in YYYY-MM-DD format)
  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate maximum date (60 days from today)
  const maxDate = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];

  const slots = selectedDate
    ? generateTimeSlotsForDate(selectedDate, appointments, settings)
    : [];

  const isClosed = selectedDate && slots.length === 0;

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Selecciona Fecha y Horario Disponible
        </h2>
        <p className="text-slate-400 text-sm">
          Horarios de atención automatizados: Lunes a Sábado de 9:00 a. m. a 8:00 p. m. (Domingos cerrado).
        </p>
      </div>

      {/* Date Selector Input */}
      <div className="glass-card p-6 rounded-2xl max-w-xl mx-auto">
        <label className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-teal-400" />
          1. Elige el Día para tu Cita
        </label>
        <input
          type="date"
          min={todayStr}
          max={maxDate}
          value={selectedDate}
          onChange={(e) => {
            onSelectDate(e.target.value);
            onSelectTimeSlot(''); // reset slot when date changes
          }}
          className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all font-medium"
        />

        {selectedDate && (
          <div className="mt-3 text-xs text-teal-300 font-medium capitalize">
            Día seleccionado: {formatDateSpanish(selectedDate)}
          </div>
        )}
      </div>

      {/* Time Slots Grid */}
      {selectedDate && (
        <div className="glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-400" />
              2. Horarios Disponibles para ese Día
            </h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span> Libre
              </span>
              <span className="flex items-center gap-1.5 text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> Ocupado
              </span>
            </div>
          </div>

          {isClosed ? (
            <div className="p-6 rounded-xl bg-amber-950/30 border border-amber-800/40 text-center text-amber-300 text-sm flex flex-col items-center justify-center gap-2">
              <AlertCircle className="w-8 h-8 text-amber-400" />
              <p className="font-semibold">El consultorio se encuentra cerrado en la fecha seleccionada.</p>
              <p className="text-xs text-slate-400">
                Recuerda que atendemos de Lunes a Sábado de 9:00 a. m. a 8:00 p. m.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {slots.map((slot) => {
                const isSelected = selectedTimeSlot === slot.time;
                return (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={!slot.isAvailable}
                    onClick={() => onSelectTimeSlot(slot.time)}
                    className={`py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 flex flex-col items-center justify-center gap-1 border ${
                      !slot.isAvailable
                        ? 'bg-slate-900/60 border-slate-800 text-slate-600 cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-teal-500 text-slate-950 border-teal-400 shadow-lg shadow-teal-500/30 font-bold scale-[1.02]'
                        : 'bg-slate-800/80 border-slate-700/80 text-slate-200 hover:border-teal-500/50 hover:bg-slate-800'
                    }`}
                  >
                    <span>{slot.label}</span>
                    <span className="text-[10px] font-normal">
                      {slot.isAvailable ? (isSelected ? '✓ Seleccionado' : 'Disponible') : 'Reservado'}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
