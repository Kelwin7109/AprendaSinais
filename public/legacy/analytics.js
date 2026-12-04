/* ==========================================================================
       CHART.JS ANALYTICS INITIALIZATION
       ========================================================================== */

    function initAnalyticsCharts() {
      const weeklyCtx = document.getElementById('weeklyChart')?.getContext('2d');
      const donutCtx = document.getElementById('progressDonutChart')?.getContext('2d');

      if (weeklyCtx) {
        new Chart(weeklyCtx, {
          type: 'line',
          data: {
            labels: Array.from({ length: 7 }, (_, index) => {
              const day = new Date();
              day.setDate(day.getDate() - 6 + index);
              return day.toLocaleDateString('pt-BR', { weekday: 'short' });
            }),
            datasets: [{
              label: 'Minutos Estudados',
            data: state.weeklyStudyMinutes || [0, 0, 0, 0, 0, 0, 0],
              borderColor: '#2563eb',
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              fill: true,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } }
          }
        });
      }

      if (donutCtx) {
        const done = state.completedSteps.length;
        const remaining = COURSE_STEPS.length - done;

        new Chart(donutCtx, {
          type: 'doughnut',
          data: {
            labels: ['Concluídas', 'Restantes'],
            datasets: [{
              data: [done, remaining],
              backgroundColor: ['#10b981', '#cbd5e1']
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false
          }
        });
      }
    }
    /* ==========================================================================
       INITIAL LOAD BOOTSTRAP
       ========================================================================== */
    window.getAprendaSinaisPage = (page) => ['home', 'sobre', 'login', 'cadastro'].includes(page) ? renderPublicPage(page) : renderAuthenticatedDashboardLayout(page);
    window.initializeAprendaSinais = function () {
      if (state.isAuthenticated && state.activePage === 'home' && window.location.pathname !== '/redefinir-senha') {
        state.activePage = state.user?.role === 'professor' ? 'painel-professor' : 'dashboard';
      }
      if (!state.isAuthenticated && !['home', 'sobre', 'login', 'cadastro'].includes(state.activePage)) state.activePage = 'home';
      navigateTo(state.activePage || 'home');
    };
    window.initializeAprendaSinaisCharts = initAnalyticsCharts;
