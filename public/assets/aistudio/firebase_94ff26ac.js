// Configuração do Firebase (projeto escudoordem-4e5be).
// MVP: as chaves ficam públicas no front-end. Depois serão movidas para um backend simples.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDq2pri4kVdukh3ze9-_6nN9SOk-IYwEuE",
  authDomain: "escudoordem-4e5be.firebaseapp.com",
  projectId: "escudoordem-4e5be",
  storageBucket: "escudoordem-4e5be.firebasestorage.app",
  messagingSenderId: "740556494321",
  appId: "1:740556494321:web:9c485df7853eead831a050",
  measurementId: "G-JKFGG5CYSH"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
