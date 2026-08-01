-- SQL Script de Supabase para el Sistema de Agendas y Citas Médicas con Anticipos

-- 1. Crear extensión para UUIDs si no existe
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Tabla de Citas (Appointments)
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    service_id TEXT NOT NULL,
    service_name TEXT NOT NULL,
    date DATE NOT NULL,
    time_slot TEXT NOT NULL,
    patient_name TEXT NOT NULL,
    patient_phone TEXT NOT NULL,
    patient_email TEXT NOT NULL,
    notes TEXT,
    total_price NUMERIC(10, 2) NOT NULL,
    deposit_amount NUMERIC(10, 2) NOT NULL,
    payment_proof_url TEXT,
    payment_reference TEXT,
    status TEXT NOT NULL DEFAULT 'pending_payment' CHECK (status IN ('pending_payment', 'confirmed', 'completed', 'cancelled')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index para búsquedas rápidas por fecha y estado de citas
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);

-- 3. Tabla de Servicios (Services)
CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    duration_minutes INT NOT NULL DEFAULT 60,
    price NUMERIC(10, 2) NOT NULL,
    deposit_percentage NUMERIC(5, 2) DEFAULT 50.00,
    icon_name TEXT DEFAULT 'Stethoscope'
);

-- Insertar servicios por defecto
INSERT INTO services (id, name, description, duration_minutes, price, deposit_percentage, icon_name)
VALUES
('1', 'Consulta Médica / Terapia Individual', 'Evaluación clínica completa, diagnóstico y plan terapeutico personalizado.', 60, 800.00, 50.00, 'Stethoscope'),
('2', 'Terapia Psicológica / Acompañamiento', 'Sesión de psicoterapia individual para manejo del estrés, ansiedad y bienestar mental.', 60, 900.00, 50.00, 'Brain'),
('3', 'Cita de Seguimiento / Control', 'Revisión de avances, ajuste de tratamiento o prescripción médica.', 30, 500.00, 50.00, 'Activity'),
('4', 'Evaluación Especializada Inicial', 'Valoración integral de primera vez con historia clínica y diagnóstico detallado.', 90, 1200.00, 50.00, 'ClipboardCheck')
ON CONFLICT (id) DO NOTHING;

-- 4. Habilitar RLS (Row Level Security) para acceso seguro
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Políticas de lectura pública para consultar turnos y servicios
CREATE POLICY "Permitir lectura de citas públicas" ON appointments FOR SELECT USING (true);
CREATE POLICY "Permitir crear citas a cualquier usuario" ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY "Permitir actualizar citas" ON appointments FOR UPDATE USING (true);

CREATE POLICY "Permitir lectura de servicios" ON services FOR SELECT USING (true);

-- 5. Crear bucket para comprobantes de transferencia en Supabase Storage
INSERT INTO storage.buckets (id, name, public) 
VALUES ('payment_proofs', 'payment_proofs', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Permitir subida libre de comprobantes" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'payment_proofs');

CREATE POLICY "Permitir lectura pública de comprobantes" ON storage.objects 
FOR SELECT USING (bucket_id = 'payment_proofs');
