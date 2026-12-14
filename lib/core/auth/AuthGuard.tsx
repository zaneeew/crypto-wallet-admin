import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/lib/core/context/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
  mode?: 'protected' | 'guest';
}

export default function AuthGuard({ children, mode = 'protected' }: AuthGuardProps) {
  const { token, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (mode === 'protected' && !token) {
      router.replace('/login');
    } else if (mode === 'guest' && token) {
      router.replace('/dashboard');
    }
  }, [token, isLoading, mode, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        Verifying session...
      </div>
    );
  }

  if (mode === 'protected' && !token) return null;
  if (mode === 'guest' && token) return null;

  return <>{children}</>;
}