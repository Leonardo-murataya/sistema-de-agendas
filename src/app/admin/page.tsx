import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const metadata = {
  title: 'Panel Médico - AgendaMed',
  description: 'Gestión de citas, verificación de comprobantes de anticipo y configuración del consultorio.',
};

export default function AdminPage() {
  return <AdminDashboard />;
}
