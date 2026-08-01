'use client';

import React, { useState, useEffect } from 'react';
import { Appointment, ClinicSettings, Service } from '@/types';
import { INITIAL_SERVICES } from '@/lib/constants';
import { fetchAppointments, fetchClinicSettings, saveAppointment } from '@/lib/storage';
import { ServiceSelector } from './ServiceSelector';
import { TimeSlotPicker } from './TimeSlotPicker';
import { PatientForm } from './PatientForm';
import { PaymentDepositStep } from './PaymentDepositStep';
import { ConfirmationStep } from './ConfirmationStep';
import { Check, ArrowLeft, ArrowRight } from 'lucide-react';

export function BookingWizard() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [loading, setLoading] = useState(true);

  // App Data
  const [services] = useState<Service[]>(INITIAL_SERVICES);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [existingAppointments, setExistingAppointments] = useState<Appointment[]>([]);

  // Form State
  const [selectedService, setSelectedService] = useState<Service | null>(INITIAL_SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentReference, setPaymentReference] = useState('');
  const [paymentProofUrl, setPaymentProofUrl] = useState('');

  // Result state
  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [loadedSettings, loadedApps] = await Promise.all([
          fetchClinicSettings(),
          fetchAppointments(),
        ]);
        setSettings(loadedSettings);
        setExistingAppointments(loadedApps);
      } catch (err) {
        console.error('Error cargando información inicial:', err);
      } finally {
        setLoading(false);
      }
    }
    loadInitialData();
  }, []);

  const handleNextStep = () => {
    if (step === 1 && !selectedService) return;
    if (step === 2 && (!selectedDate || !selectedTimeSlot)) return;
    if (step === 3 && (!patientName.trim() || !patientPhone.trim() || !patientEmail.trim())) return;

    if (step < 4) {
      setStep((prev) => (prev + 1) as any);
    }
  };

  const handlePrevStep = () => {
    if (step > 1 && step < 5) {
      setStep((prev) => (prev - 1) as any);
    }
  };

  const handleConfirmBooking = async () => {
    if (!selectedService || !selectedDate || !selectedTimeSlot || !settings) return;

    setIsSubmitting(true);
    try {
      const depositAmount = (selectedService.price * selectedService.depositPercentage) / 100;

      const newApp = await saveAppointment({
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        patientName,
        patientPhone,
        patientEmail,
        notes,
        totalPrice: selectedService.price,
        depositAmount,
        paymentReference,
        paymentProofUrl,
      });

      setCreatedAppointment(newApp);
      setStep(5);
    } catch (err) {
      console.error('Error al guardar la cita:', err);
      alert('Ocurrió un error al procesar la cita. Inténtalo de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setSelectedDate('');
    setSelectedTimeSlot(null);
    setPatientName('');
    setPatientPhone('');
    setPatientEmail('');
    setNotes('');
    setPaymentReference('');
    setPaymentProofUrl('');
    setCreatedAppointment(null);
  };

  if (loading || !settings) {
    return (
      <div className="py-20 text-center text-slate-400">
        <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        Cargando sistema de citas y disponibilidad...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Progress Bar Steps (Hide on confirmation step 5) */}
      {step < 5 && (
        <div className="glass-panel p-4 rounded-2xl">
          <div className="flex items-center justify-between">
            {[
              { id: 1, label: 'Terapia' },
              { id: 2, label: 'Fecha y Hora' },
              { id: 3, label: 'Paciente' },
              { id: 4, label: 'Anticipo 50%' },
            ].map((s, idx) => {
              const isCompleted = step > s.id;
              const isCurrent = step === s.id;

              return (
                <React.Fragment key={s.id}>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isCompleted
                          ? 'bg-teal-500 text-slate-950'
                          : isCurrent
                          ? 'bg-cyan-500 text-slate-950 ring-4 ring-cyan-500/20'
                          : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : s.id}
                    </div>
                    <span
                      className={`text-xs font-semibold hidden sm:inline ${
                        isCurrent ? 'text-white' : isCompleted ? 'text-teal-300' : 'text-slate-500'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>

                  {idx < 3 && (
                    <div
                      className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                        step > s.id ? 'bg-teal-500' : 'bg-slate-800'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* Step Content */}
      <div className="min-h-[400px]">
        {step === 1 && (
          <ServiceSelector
            services={services}
            selectedService={selectedService}
            onSelectService={(s) => setSelectedService(s)}
          />
        )}

        {step === 2 && (
          <TimeSlotPicker
            selectedDate={selectedDate}
            onSelectDate={(d) => setSelectedDate(d)}
            selectedTimeSlot={selectedTimeSlot}
            onSelectTimeSlot={(t) => setSelectedTimeSlot(t)}
            appointments={existingAppointments}
            settings={settings}
          />
        )}

        {step === 3 && (
          <PatientForm
            patientName={patientName}
            setPatientName={setPatientName}
            patientPhone={patientPhone}
            setPatientPhone={setPatientPhone}
            patientEmail={patientEmail}
            setPatientEmail={setPatientEmail}
            notes={notes}
            setNotes={setNotes}
          />
        )}

        {step === 4 && selectedService && (
          <PaymentDepositStep
            service={selectedService}
            date={selectedDate}
            timeSlot={selectedTimeSlot || ''}
            patientName={patientName}
            settings={settings}
            paymentReference={paymentReference}
            setPaymentReference={setPaymentReference}
            paymentProofUrl={paymentProofUrl}
            setPaymentProofUrl={setPaymentProofUrl}
            onConfirmBooking={handleConfirmBooking}
            isSubmitting={isSubmitting}
          />
        )}

        {step === 5 && createdAppointment && (
          <ConfirmationStep
            appointment={createdAppointment}
            settings={settings}
            onReset={handleReset}
          />
        )}
      </div>

      {/* Footer Navigation Buttons (Steps 1 to 3) */}
      {step < 4 && (
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            type="button"
            disabled={step === 1}
            onClick={handlePrevStep}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 border ${
              step === 1
                ? 'opacity-0 cursor-default'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior</span>
          </button>

          <button
            type="button"
            disabled={
              (step === 1 && !selectedService) ||
              (step === 2 && (!selectedDate || !selectedTimeSlot)) ||
              (step === 3 && (!patientName.trim() || !patientPhone.trim() || !patientEmail.trim()))
            }
            onClick={handleNextStep}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-extrabold text-sm shadow-lg shadow-teal-500/20 transition-all flex items-center gap-2"
          >
            <span>Continuar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
}
