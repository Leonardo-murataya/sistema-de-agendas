'use client';

import React from 'react';
import { Service } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { Stethoscope, Brain, Activity, ClipboardCheck, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

interface ServiceSelectorProps {
  services: Service[];
  selectedService: Service | null;
  onSelectService: (service: Service) => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Stethoscope: <Stethoscope className="w-6 h-6 text-teal-400" />,
  Brain: <Brain className="w-6 h-6 text-cyan-400" />,
  Activity: <Activity className="w-6 h-6 text-emerald-400" />,
  ClipboardCheck: <ClipboardCheck className="w-6 h-6 text-sky-400" />,
};

export function ServiceSelector({
  services,
  selectedService,
  onSelectService,
}: ServiceSelectorProps) {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Selecciona el Tipo de Terapia o Consulta
        </h2>
        <p className="text-slate-400 text-sm">
          Elige el servicio médico o psicoterapéutico que deseas agendar. Todos los servicios requieren un anticipo del 50% para asegurar tu lugar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => {
          const isSelected = selectedService?.id === service.id;
          const depositAmount = (service.price * service.depositPercentage) / 100;

          return (
            <div
              key={service.id}
              onClick={() => onSelectService(service)}
              className={`cursor-pointer p-5 rounded-2xl transition-all duration-200 glass-card relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-2 border-teal-500 bg-teal-950/30 ring-2 ring-teal-500/20'
                  : 'hover:border-slate-600'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 bg-teal-500 text-slate-950 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-bl-xl shadow-md">
                  Seleccionado
                </div>
              )}

              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    {ICON_MAP[service.iconName] || <Stethoscope className="w-6 h-6 text-teal-400" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{service.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-teal-400" />
                      <span>{service.durationMinutes} minutos de sesión</span>
                    </div>
                  </div>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Costo Total:</span>
                  <span className="text-lg font-extrabold text-white">{formatCurrency(service.price)}</span>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-teal-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Anticipo (50%):
                  </span>
                  <span className="text-base font-bold text-teal-300">{formatCurrency(depositAmount)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
