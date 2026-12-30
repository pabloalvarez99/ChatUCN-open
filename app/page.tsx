'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';

export default function AuthPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists() && userDoc.data().username) {
          router.push('/chat');
        } else {
          router.push('/setup');
        }
      }
    });

    return () => unsubscribe();
  }, [router]);

  const correoPrueba = process.env.NEXT_PUBLIC_TEST_EMAIL;


  const isAllowedEmail = (email: string | null) => {
    if (!email) return false;
    // Permitir correos @alumnos.ucn.cl y correo de prueba
    return email.endsWith('@alumnos.ucn.cl') || (!!correoPrueba && email === correoPrueba);
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);

    try {
      const provider = new GoogleAuthProvider();

      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (!isAllowedEmail(user.email)) {
        await auth.signOut();
        setError('Debes usar tu correo institucional (@alumnos.ucn.cl)');
        setLoading(false);
        return;
      }

      const userDoc = await getDoc(doc(db, 'users', user.uid));

      if (userDoc.exists() && userDoc.data().username) {
        router.push('/chat');
      } else {
        router.push('/setup');
      }
    } catch (error: any) {
      setError('Error al iniciar sesión: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--bg-primary))]">
      <div className="w-full max-w-md p-8">
        <div className="bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))] rounded-2xl p-12">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-light text-[rgb(var(--text-primary))] mb-3 tracking-tight">
              ChatUCN
            </h1>
            <p className="text-[rgb(var(--text-secondary))] text-sm font-light">
              Comunidad UCN
            </p>
          </div>

          <div className="space-y-4">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full bg-[rgb(var(--bg-tertiary))] border border-[rgb(var(--border-color))] text-[rgb(var(--text-primary))] py-4 px-6 rounded-xl hover:bg-[rgb(var(--bg-primary))] transition-all flex items-center justify-center gap-3 font-light disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {loading ? 'Iniciando...' : 'Continuar con Google'}
            </button>

            <p className="text-xs text-[rgb(var(--text-tertiary))] text-center mt-6 font-light">
              Exclusivo para correos @alumnos.ucn.cl
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
