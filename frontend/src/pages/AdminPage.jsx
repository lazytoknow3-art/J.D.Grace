import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';
import { Loader2 } from 'lucide-react';

export default function AdminPage() {
  const { admin, checkAuth } = useAuthStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const verify = async () => {
      await checkAuth();
      setChecking(false);
    };
    verify();
  }, [checkAuth]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-steel-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-10 h-10 text-aqua-500 animate-spin" />
          <p className="text-steel-500 font-body text-sm">Verifying session…</p>
        </div>
      </div>
    );
  }

  return admin ? <AdminDashboard /> : <AdminLogin />;
}
