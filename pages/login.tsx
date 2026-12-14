import Head from 'next/head';
import AuthGuard from '@/lib/core/auth/AuthGuard';
import LoginForm from '@/lib/feature/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <AuthGuard mode="guest">
      <Head>
        <title>Login - Crypto Wallet Admin</title>
      </Head>
      <LoginForm />
    </AuthGuard>
  );
}