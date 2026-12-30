'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';

export default function SetupPage() {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push('/');
      }
    });

    return () => unsubscribe();
  }, [router]);

  const checkUsernameExists = async (username: string) => {
    const q = query(collection(db, 'users'), where('username', '==', username));
    const querySnapshot = await getDocs(q);
    return !querySnapshot.empty;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (username.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres');
      setLoading(false);
      return;
    }

    if (username.length > 20) {
      setError('El nombre no puede tener más de 20 caracteres');
      setLoading(false);
      return;
    }

    try {
      const exists = await checkUsernameExists(username);

      if (exists) {
        setError('Este nombre ya está en uso');
        setLoading(false);
        return;
      }

      const user = auth.currentUser;
      if (user) {
        await setDoc(doc(db, 'users', user.uid), {
          username: username,
          email: user.email,
          displayName: username,
          role: 'user',
          points: 0,
          badges: [],
          createdAt: new Date(),
          isOnline: true,
          status: 'online',
        });

        router.push('/chat');
      }
    } catch (error: any) {
      setError('Error: ' + error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(var(--bg-primary))]">
      <div className="w-full max-w-md p-8">
        <div className="bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-color))] rounded-2xl p-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-light text-[rgb(var(--text-primary))] mb-3 tracking-tight">
              Bienvenido
            </h1>
            <p className="text-[rgb(var(--text-secondary))] text-sm font-light">
              Elige tu nombre de usuario
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Usuario"
                className="w-full px-5 py-4 bg-[rgb(var(--bg-tertiary))] border border-[rgb(var(--border-color))] rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-[rgb(var(--text-primary))] font-light transition"
                required
                maxLength={20}
              />
              <p className="text-xs text-[rgb(var(--text-tertiary))] mt-2 font-light">
                3-20 caracteres
              </p>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 dark:bg-blue-500 text-white py-4 rounded-xl hover:bg-blue-700 dark:hover:bg-blue-600 transition font-light disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Guardando...' : 'Continuar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
