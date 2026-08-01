import { BookingWizard } from '@/components/booking/BookingWizard';
import { Clock, ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-semibold">
          <Award className="w-4 h-4" />
          <span>Atención Profesional en Medicina y Salud Integral</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          Agenda tu Cita Médica o Terapia
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Consulta la disponibilidad en vivo y aparta tu sesión de forma segura. Todas las citas requieren la confirmación de un **50% de anticipo** para asegurar tu horario.
        </p>

        {/* Info Badges */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-300">
          <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>Lun a Sáb: 9:00 a. m. - 8:00 p. m.</span>
          </span>

          <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>Anticipo del 50% con Garantía de Lugar</span>
          </span>

          <span className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-lg border border-slate-800">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>Confirmación Inmediata por WhatsApp</span>
          </span>
        </div>
      </section>

      {/* Main Booking Wizard */}
      <section>
        <BookingWizard />
      </section>

    </div>
  );
}
