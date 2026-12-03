/* ==========================================================================
       STATE MANAGEMENT & INITIAL STATE (PERSISTENT VIA LOCALSTORAGE)
       ========================================================================== */
    
    const DEFAULT_STATE = {
      user: {
        id: null,
        name: "Ana Silva",
        email: "ana.silva@exemplo.com",
        bio: "Entusiasta de inclusão social, estudante de Libras e educadora apaixonada.",
        level: "Nível 1 - Aprendiz de Sinais",
        avatar: "",
        notificationsEnabled: true
      },
      isAuthenticated: false,
      currentStepId: 5, // Step 5 is currently in progress
      completedSteps: [1, 2, 3, 4], // 4/10 finished (40%)
      studyTimeMinutes: 225, // 3h 45min
      streakDays: 5,
      exerciseAccuracy: 88,
      activePage: 'dashboard',
      activeCourseStep: 5
    };

    // Load or initialize persistent state
    const STATE_KEY = 'aprenda_sinais_v2_state';
    let state = JSON.parse(localStorage.getItem(STATE_KEY)) || { ...DEFAULT_STATE };
    state.user = { ...DEFAULT_STATE.user };
    state.isAuthenticated = false;

    window.aprendaSinaisIsAuthenticated = () => state.isAuthenticated;
    window.aprendaSinaisGetUserRole = () => state.user?.role || 'aluno';

    function saveState() {
      if (localStorage.getItem('aprenda_sinais_access_token')) {
        localStorage.removeItem(STATE_KEY);
        return;
      }
      const { user: _user, isAuthenticated: _isAuthenticated, ...stateForDemo } = state;
      localStorage.setItem(STATE_KEY, JSON.stringify(stateForDemo));
    }

    // Remove any profile data left by older versions of the local demo state.
    saveState();

    /* ==========================================================================
       MINI COURSE STEPS DATABASE (10 DETAILED STAGES)
       ========================================================================== */

    // The legacy scripts load before the React module assigns these globals.
    // Resolve them on access so the data is available after main.jsx starts.
    const COURSE_STEPS = new Proxy([], {
      get(_target, property) {
        const steps = window.COURSE_STEPS;
        const value = steps?.[property];
        return typeof value === 'function' ? value.bind(steps) : value;
      }
    });

    /* ==========================================================================
       EBOOKS CATALOG (4 COMPREHENSIVE EBOOKS)
       ========================================================================== */

    const EBOOKS_DATA = new Proxy([], {
      get(_target, property) {
        const ebooks = window.EBOOKS_DATA;
        const value = ebooks?.[property];
        return typeof value === 'function' ? value.bind(ebooks) : value;
      }
    });

    /* ==========================================================================
       ROUTING SYSTEM & VIEW CONTROLLER
       ========================================================================== */

    function navigateTo(page, param = null) {
      state.activePage = page;
      if (param) state.activeCourseStep = param;
      saveState();

      const isPublicPage = ['home', 'sobre', 'login', 'cadastro'].includes(page);
      if (!isPublicPage && !state.isAuthenticated) {
        showToast('Por favor, faça login para acessar a área de estudos.', 'info');
        navigateTo('login');
        return;
      }
      if (page === 'painel-professor' && state.user?.role !== 'professor') {
        showToast('Este painel é exclusivo para contas de professor.', 'warning');
        return;
      }
      document.getElementById('public-header')?.classList.toggle('hidden', !isPublicPage);
      window.dispatchEvent(new CustomEvent('aprenda-sinais:navigate', { detail: page }));
      window.scrollTo(0, 0);
    }

    function scrollToSection(id) {
      if (state.activePage !== 'home') {
        navigateTo('home');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }

    window.setAuthenticatedUserFromApi = (usuario) => {
      const mesmaConta = state.isAuthenticated && state.user?.id === usuario.id;
      if (!mesmaConta) {
        state.completedSteps = [];
        state.currentStepId = 1;
        state.activeCourseStep = 1;
        state.studyTimeMinutes = 0;
        state.streakDays = 0;
        state.exerciseAccuracy = 0;
        state.totalAttempts = 0;
        state.weeklyStudyMinutes = Array(7).fill(0);
      }
      state.user = {
        ...DEFAULT_STATE.user,
        id: usuario.id,
        name: usuario.nome,
        email: usuario.email,
        bio: usuario.bio || '',
        role: usuario.papel || usuario.role || 'aluno',
        avatar: usuario.fotoUrl
          ? (window.aprendaApi?.urlFor?.(usuario.fotoUrl) || usuario.fotoUrl)
          : (mesmaConta ? state.user.avatar : ''),
      };
      state.isAuthenticated = true;
      saveState();
    };

    window.clearAuthenticatedUserFromApi = () => {
      state.user = { ...DEFAULT_STATE.user };
      state.isAuthenticated = false;
      state.completedSteps = [];
      state.currentStepId = 1;
      state.activeCourseStep = 1;
      state.studyTimeMinutes = 0;
      state.streakDays = 0;
      state.exerciseAccuracy = 0;
      state.totalAttempts = 0;
      state.weeklyStudyMinutes = Array(7).fill(0);
      localStorage.removeItem(STATE_KEY);
      saveState();
    };

    window.setProgressFromApi = (progresso) => {
      state.completedSteps = progresso.etapasConcluidas || [];
      state.currentStepId = progresso.etapaAtual || 1;
      state.activeCourseStep = state.currentStepId;
      state.studyTimeMinutes = progresso.tempoEstudoMinutos || 0;
      state.streakDays = progresso.diasSeguidos || 0;
      saveState();
    };

    window.setAnalyticsFromApi = (analytics) => {
      state.exerciseAccuracy = analytics.precisaoExercicios || 0;
      state.totalAttempts = analytics.totalTentativas || 0;
      state.weeklyStudyMinutes = analytics.minutosUltimaSemana || Array(7).fill(0);
      saveState();
    };

    window.setAttendanceFromApi = (records) => {
      window.aprendaSinaisAttendance = Array.isArray(records) ? records : [];
      window.initializeLiveClasses?.();
    };
