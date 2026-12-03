import React, { useEffect, useState } from 'react';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import CoursePage from '../pages/CoursePage';
import EbooksPage from '../pages/EbooksPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import ProfilePage from '../pages/ProfilePage';
import LiveClassesPage from '../pages/LiveClassesPage';
import ResetPasswordPage from '../pages/ResetPasswordPage';
import TeacherClassesPage from '../pages/TeacherClassesPage';

const routes = {
  home: HomePage,
  sobre: AboutPage,
  login: LoginPage,
  cadastro: RegisterPage,
  dashboard: DashboardPage,
  curso: CoursePage,
  ebooks: EbooksPage,
  analytics: AnalyticsPage,
  perfil: ProfilePage,
  'aulas-aovivo': LiveClassesPage,
  'redefinir-senha': ResetPasswordPage,
  'painel-professor': TeacherClassesPage,
};

export default function AppRoutes() {
  const [page, setPage] = useState(() => window.location.pathname === '/redefinir-senha' ? 'redefinir-senha' : 'home');
  const [pageRevision, setPageRevision] = useState(0);
  const [ready, setReady] = useState(false);
  const Page = routes[page] ?? HomePage;

  useEffect(() => {
    const handleNavigation = (event) => {
      setPage(event.detail);
      setPageRevision((revision) => revision + 1);
    };
    window.addEventListener('aprenda-sinais:navigate', handleNavigation);
    let active = true;
    Promise.resolve(window.aprendaSinaisSessionReady)
      .finally(() => {
        if (active) {
          window.initializeAprendaSinais?.();
          setReady(true);
        }
      });
    return () => {
      active = false;
      window.removeEventListener('aprenda-sinais:navigate', handleNavigation);
    };
  }, []);

  return ready ? <Page key={`${page}-${pageRevision}`} /> : <main className="p-8 text-center text-slate-600">Carregando sua conta...</main>;
}
