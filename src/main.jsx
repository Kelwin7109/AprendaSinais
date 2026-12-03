import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { COURSE_STEPS, EBOOKS_DATA } from './data.js';
import { apiRequest, apiUrl, clearAccessToken, getAccessToken, registerUnauthorizedHandler, setAccessToken } from './lib/api.js';
import './styles.css';

window.COURSE_STEPS = COURSE_STEPS;
window.EBOOKS_DATA = EBOOKS_DATA;
window.aprendaApi = { request: apiRequest, urlFor: apiUrl, getAccessToken, setAccessToken, clearAccessToken };
registerUnauthorizedHandler(() => {
  window.clearAuthenticatedUserFromApi?.();
  window.navigateTo?.('login');
});

window.aprendaSinaisSessionReady = (async () => {
  if (window.location.pathname === '/redefinir-senha' || !getAccessToken()) return;
  try {
    const user = await apiRequest('/usuarios/me');
    window.setAuthenticatedUserFromApi?.(user);
    const results = await Promise.allSettled([
      apiRequest('/usuarios/me/progresso'),
      apiRequest('/usuarios/me/analytics'),
      apiRequest('/usuarios/me/presencas'),
    ]);
    if (results[0].status === 'fulfilled') window.setProgressFromApi?.(results[0].value);
    if (results[1].status === 'fulfilled') window.setAnalyticsFromApi?.(results[1].value);
    if (results[2].status === 'fulfilled') window.setAttendanceFromApi?.(results[2].value);
  } catch {
    // apiRequest encerra a sessão em 401; falhas de rede mantêm o token.
  }
})();

createRoot(document.getElementById('root')).render(<App />);
