'use client';

import React, { useState } from 'react';
import { ClinicSettings, Service } from '@/types';
import { formatCurrency, formatDateSpanish, formatTime12h } from '@/lib/utils';
import { CreditCard, Building2, Copy, Check, Upload, ShieldAlert, AlertTriangle, ArrowRight } from 'lucide-react';

interface PaymentDepositStepProps {
  service: Service;
  date: string;
  timeSlot: string;
  patientName: string;
  settings: ClinicSettings;
  paymentReference: string;
  setPaymentReference: (val: string) => void;
  paymentProofUrl: string;
  setPaymentProofUrl: (val: string) => void;
  onConfirmBooking: () => void;
  isSubmitting: boolean;
}

export function PaymentDepositStep({
  service,
  date,
  timeSlot,
  patientName,
  settings,
  paymentReference,
  setPaymentReference,
  paymentProofUrl,
  setPaymentProofUrl,
  onConfirmBooking,
  isSubmitting,
}: PaymentDepositStepProps) {
  const [copiedClabe, setCopiedClabe] = useState(false);
  const depositAmount = (service.price * service.depositPercentage) / 100;
  const remainingAmount = service.price - depositAmount;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedClabe(true);
    setTimeout(() => setCopiedClabe(false), 2500);
  };

  const handleSimulatedProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create local object URL for instant preview
      const objectUrl = URL.createObjectURL(file);
      setPaymentProofUrl(objectUrl);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Confirmación y Anticipo del 50%
        </h2>
        <p className="text-slate-400 text-sm">
          Para apartar y asegurar la fecha solicitada, realiza el depósito o transferencia del anticipo.
        </p>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Resumen del Pago & Datos Bancarios */}
        <div className="space-y-4">
          <div className="glass-card p-5 rounded-2xl border-l-4 border-l-teal-500">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3">
              Resumen de la Cita
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Servicio:</span>
                <span className="font-semibold text-white">{service.name}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Fecha:</span>
                <span className="font-semibold text-white capitalize">{formatDateSpanish(date)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Horario:</span>
                <span className="font-semibold text-teal-400">{formatTime12h(timeSlot)}</span>
              </div>
              <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-2">
                <span>Costo Total:</span>
                <span className="font-bold text-white">{formatCurrency(service.price)}</span>
              </div>
              <div className="flex justify-between text-teal-300 text-base font-extrabold border-t border-slate-800/80 pt-2 bg-teal-950/30 p-2 rounded-lg">
                <span>Anticipo Requerido (50%):</span>
                <span>{formatCurrency(depositAmount)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-400 pt-1">
                <span>Restante a pagar en consulta:</span>
                <span>{formatCurrency(remainingAmount)}</span>
              </div>
            </div>
          </div>

          {/* Cuentas Bancarias */}
          <div className="glass-card p-5 rounded-2xl">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4 text-cyan-400" />
              Datos para Depósito / Transferencia
            </h3>
            
            <div className="space-y-2 text-xs bg-slate-900/90 p-4 rounded-xl border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Banco:</span>
                <span className="font-semibold text-white">{settings.bankName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Titular:</span>
                <span className="font-semibold text-white">{settings.accountHolder}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 block">CLABE Interbancaria:</span>
                  <span className="font-mono text-sm text-teal-300 font-bold tracking-wider">
                    {settings.clabe}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(settings.clabe)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium text-[11px] flex items-center gap-1.5 transition-colors border border-slate-700"
                >
                  {copiedClabe ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>¡Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Registro del Comprobante & Políticas */}
        <div className="space-y-4 flex flex-col justify-between">
          <div className="glass-card p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-teal-400" />
              Registro de Comprobante
            </h3>

            {/* Folio / Número de Referencia */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Número de Folio o Referencia (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. REF-981240 o 12 dígitos"
                value={paymentReference}
                onChange={(e) => setPaymentReference(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>

            {/* Subir imagen de comprobante */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Subir Foto o Captura de Comprobante
              </label>
              <label className="border-2 border-dashed border-slate-700 hover:border-teal-500 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition-colors bg-slate-900/60">
                <Upload className="w-6 h-6 text-teal-400 mb-1" />
                <span className="text-xs text-slate-300 font-medium">
                  {paymentProofUrl ? '✓ Comprobante seleccionado' : 'Haz clic para adjuntar comprobante'}
                </span>
                <span className="text-[10px] text-slate-500">JPG, PNG o PDF</span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleSimulatedProofUpload}
                  className="hidden"
                />
              </label>

              {paymentProofUrl && (
                <div className="mt-2 text-xs text-emerald-400 flex items-center gap-1">
                  <Check className="w-4 h-4" /> Comprobante adjuntado correctamente
                </div>
              )}
            </div>

            {/* Disclaimer Política de No Reembolso */}
            <div className="p-3 bg-amber-950/40 border border-amber-800/50 rounded-xl text-[11px] text-amber-200 leading-relaxed flex items-start gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold text-amber-300">Política de Reservación:</strong>
                El anticipo del 50% ({formatCurrency(depositAmount)}) asegura tu horario reservado. En caso de inasistencia o cancelación con menos de 24h previa, el anticipo no será reembolsable.
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirmBooking}
            className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-extrabold text-base shadow-xl shadow-teal-500/20 transition-all flex items-center justify-center gap-2 transform active:scale-98"
          >
            {isSubmitting ? (
              <span>Procesando Reservación...</span>
            ) : (
              <>
                <span>Confirmar Cita y Enviar Comprobante</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
