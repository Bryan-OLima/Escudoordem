// Configuração do Firebase (projeto escudoordem-4e5be).
// MVP: as chaves ficam públicas no front-end. Depois serão movidas para um backend simples.
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyDq2pri4kVdukh3ze9-_6nN9SOk-IYwEuE',
  authDomain: 'escudoordem-4e5be.firebaseapp.com',
  projectId: 'escudoordem-4e5be',
  storageBucket: 'escudoordem-4e5be.firebasestorage.app',
  messagingSenderId: '740556494321',
  appId: '1:740556494321:web:9c485df7853eead831a050',
  measurementId: 'G-JKFGG5CYSH',
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export let analytics: Analytics | null = null;
if (typeof window !== 'undefined') {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      analytics = null;
    });
}

// Firestore com cache em memória (padrão): nada do Escudo fica gravado no dispositivo após fechar a aba.
export const db = getFirestore(app);
