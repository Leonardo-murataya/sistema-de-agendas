'use client';

import React, { useState, useEffect } from 'react';
import { Appointment, AppointmentStatus, ClinicSettings } from '@/types';
import { fetchAppointments, fetchClinicSettings, saveClinicSettings, updateAppointmentStatus } from '@/lib/storage';
import { formatCurrency, formatDateSpanish, formatTime12h } from '@/lib/utils';
import {
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  Search,
  Filter,
  DollarSign,
  UserCheck,
  Settings,
  Phone,
  Eye,
  FileCheck,
  ShieldCheck,
  Ban,
} from 'lucide-react';

export function AdminDashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Proof Modal
  const [selectedProofUrl, setSelectedProofUrl] = useState<string | null>(null);

  // Settings Modal
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [bankName, setBankName] = useState('');
  const [clabe, setClabe] = useState('');
  const [accountHolder, setAccountHolder] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [apps, sett] = await Promise.all([fetchAppointments(), fetchClinicSettings()]);
      setAppointments(apps);
      setSettings(sett);
      setBankName(sett.bankName);
      setClabe(sett.clabe);
      setAccountHolder(sett.accountHolder);
    } catch (e) {
      console.error('Error cargando datos en panel admin:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStatusChange = async (id: string, newStatus: AppointmentStatus) => {
    await updateAppointmentStatus(id, newStatus);
    loadData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    const updated: ClinicSettings = {
      ...settings,
      bankName,
      clabe,
      accountHolder,
    };
    await saveClinicSettings(updated);
    setSettings(updated);
    setIsSettingsOpen(false);
    alert('Configuración bancaria de anticipos guardada correctamente.');
  };

  // Metrics
  const totalAppointments = appointments.length;
  const pendingPaymentCount = appointments.filter((a) => a.status === 'pending_payment').length;
  const confirmedCount = appointments.filter((a) => a.status === 'confirmed').length;
  const totalDepositsCollected = appointments
    .filter((a) => a.status === 'confirmed' || a.status === 'completed')
    .reduce((acc, curr) => acc + curr.depositAmount, 0);

  // Filtered Appointments
  const filteredAppointments = appointments.filter((app) => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesSearch =
      app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.patientPhone.includes(searchTerm) ||
      app.serviceName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  if (loading || !settings) {
    return (
      <div className="py-20 text-center text-slate-400">
        <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        Cargando panel de administración médica...
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Admin Header Title & Settings Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-teal-400" />
            <span>Panel de Gestión de Citas y Anticipos</span>
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {settings.clinicName} • Control de reservaciones y recepción de anticipos (50%)
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsSettingsOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 border border-slate-700 transition-colors"
        >
          <Settings className="w-4 h-4 text-teal-400" />
          <span>Configurar Cuenta de Anticipos</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-card p-5 rounded-2xl border-l-4 border-l-cyan-500">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1">
            <span>Total de Citas</span>
            <CalendarIcon className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black text-white">{totalAppointments}</div>
          <span className="text-[11px] text-slate-400">Histórico de solicitudes</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-l-4 border-l-amber-500">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1">
            <span>Pendientes de Confirmación</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">{pendingPaymentCount}</div>
          <span className="text-[11px] text-amber-300 font-medium">Requieren revisar comprobante</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1">
            <span>Citas Confirmadas</span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{confirmedCount}</div>
          <span className="text-[11px] text-slate-400">Anticipo validado</span>
        </div>

        <div className="glass-card p-5 rounded-2xl border-l-4 border-l-teal-500">
          <div className="flex justify-between items-center text-slate-400 text-xs mb-1">
            <span>Anticipos Cobrados</span>
            <DollarSign className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl font-black text-white">{formatCurrency(totalDepositsCollected)}</div>
          <span className="text-[11px] text-teal-400 font-semibold">Garantizado en cuenta</span>
        </div>

      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {[
            { id: 'all', label: 'Todas' },
            { id: 'pending_payment', label: 'Pendientes (Anticipo)' },
            { id: 'confirmed', label: 'Confirmadas' },
            { id: 'completed', label: 'Completadas' },
            { id: 'cancelled', label: 'Canceladas / Inasistencia' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === tab.id
                  ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Buscar por paciente o teléfono..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs placeholder-slate-500 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          />
        </div>

      </div>

      {/* Appointments List / Table */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400 text-[11px] font-bold uppercase tracking-wider border-b border-slate-800">
                <th className="py-3.5 px-4">Paciente</th>
                <th className="py-3.5 px-4">Servicio / Terapia</th>
                <th className="py-3.5 px-4">Fecha y Hora</th>
                <th className="py-3.5 px-4">Anticipo (50%)</th>
                <th className="py-3.5 px-4">Comprobante / Ref</th>
                <th className="py-3.5 px-4">Estado</th>
                <th className="py-3.5 px-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    No se encontraron citas registradas con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-800/40 transition-colors">
                    
                    {/* Paciente */}
                    <td className="py-4 px-4">
                      <div className="font-bold text-white text-sm">{app.patientName}</div>
                      <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <Phone className="w-3 h-3 text-teal-400" />
                        <span>{app.patientPhone}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">{app.patientEmail}</div>
                    </td>

                    {/* Servicio */}
                    <td className="py-4 px-4">
                      <span className="font-semibold text-slate-200 block">{app.serviceName}</span>
                      <span className="text-[11px] text-slate-400">Total: {formatCurrency(app.totalPrice)}</span>
                    </td>

                    {/* Fecha y Hora */}
                    <td className="py-4 px-4">
                      <span className="font-bold text-teal-300 block capitalize">
                        {formatDateSpanish(app.date)}
                      </span>
                      <span className="text-[11px] text-slate-300 font-semibold">
                        ⏰ {formatTime12h(app.timeSlot)}
                      </span>
                    </td>

                    {/* Anticipo */}
                    <td className="py-4 px-4">
                      <span className="font-extrabold text-emerald-400 block">
                        {formatCurrency(app.depositAmount)}
                      </span>
                      <span className="text-[10px] text-slate-400">50% requerido</span>
                    </td>

                    {/* Comprobante / Ref */}
                    <td className="py-4 px-4">
                      {app.paymentReference ? (
                        <div className="font-mono text-[11px] text-cyan-300 font-bold">
                          {app.paymentReference}
                        </div>
                      ) : (
                        <span className="text-slate-500 italic text-[11px]">Sin referencia</span>
                      )}

                      {app.paymentProofUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedProofUrl(app.paymentProofUrl || null)}
                          className="mt-1 text-[11px] text-teal-400 hover:text-teal-300 underline flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" /> Ver Comprobante
                        </button>
                      )}
                    </td>

                    {/* Estado Badge */}
                    <td className="py-4 px-4">
                      {app.status === 'pending_payment' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-950/60 border border-amber-700/50 text-amber-300 flex items-center gap-1 w-max">
                          <Clock className="w-3 h-3" /> Pendiente Pago
                        </span>
                      )}
                      {app.status === 'confirmed' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 flex items-center gap-1 w-max">
                          <CheckCircle className="w-3 h-3" /> Confirmada
                        </span>
                      )}
                      {app.status === 'completed' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-cyan-950/60 border border-cyan-700/50 text-cyan-300 flex items-center gap-1 w-max">
                          <UserCheck className="w-3 h-3" /> Completada
                        </span>
                      )}
                      {app.status === 'cancelled' && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-950/60 border border-rose-700/50 text-rose-300 flex items-center gap-1 w-max">
                          <Ban className="w-3 h-3" /> Cancelada / No-Show
                        </span>
                      )}
                    </td>

                    {/* Acciones */}
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {app.status === 'pending_payment' && (
                          <button
                            type="button"
                            title="Aprobar Anticipo y Confirmar Cita"
                            onClick={() => handleStatusChange(app.id, 'confirmed')}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-[11px] font-bold transition-colors flex items-center gap-1 shadow"
                          >
                            <FileCheck className="w-3.5 h-3.5" /> Confirmar
                          </button>
                        )}

                        {app.status === 'confirmed' && (
                          <button
                            type="button"
                            title="Marcar como Consulta Completada"
                            onClick={() => handleStatusChange(app.id, 'completed')}
                            className="px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-medium transition-colors"
                          >
                            Completar
                          </button>
                        )}

                        {app.status !== 'cancelled' && (
                          <button
                            type="button"
                            title="Marcar Inasistencia (Se pierde anticipo)"
                            onClick={() => handleStatusChange(app.id, 'cancelled')}
                            className="px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 border border-rose-800 text-rose-300 text-[11px] font-medium transition-colors"
                          >
                            Inasistencia
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Ver Comprobante */}
      {selectedProofUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel p-6 rounded-2xl max-w-lg w-full space-y-4">
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Comprobante de Pago Adjuntado</h3>
              <button
                type="button"
                onClick={() => setSelectedProofUrl(null)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>
            <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 max-h-[70vh] overflow-auto flex items-center justify-center">
              <img
                src={selectedProofUrl}
                alt="Comprobante de pago"
                className="max-w-full h-auto rounded-lg object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => setSelectedProofUrl(null)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      {/* Modal Editar Configuración de Cuenta de Anticipo */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSettings}
            className="glass-panel p-6 rounded-2xl max-w-md w-full space-y-4 border border-teal-500/40"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-teal-400" />
                Configurar Datos Bancarios para Anticipos
              </h3>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="text-slate-400 hover:text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre del Banco</label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">CLABE Interbancaria (18 dígitos)</label>
              <input
                type="text"
                required
                value={clabe}
                onChange={(e) => setClabe(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre del Titular de la Cuenta</label>
              <input
                type="text"
                required
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs"
              />
            </div>

            <div className="pt-3 flex gap-3">
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="flex-1 py-2.5 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-700"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 rounded-xl text-xs font-extrabold shadow-lg shadow-teal-500/20"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
