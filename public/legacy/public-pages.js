/* ==========================================================================
       PUBLIC PAGES RENDERING
       ========================================================================== */

    function renderPublicPage(page) {
      switch (page) {
        case 'home':
          return `
            <!-- HERO SECTION -->
            <main id="main-content">
            <section class="relative isolate overflow-hidden bg-gradient-to-br from-brand-50 via-white to-sky-50 py-20 lg:py-28 border-b border-slate-200/80 hc-bg">
              <div aria-hidden="true" class="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"></div>
              <div aria-hidden="true" class="pointer-events-none absolute -bottom-36 left-1/4 h-80 w-80 rounded-full bg-cyan-100/70 blur-3xl"></div>
              <div class="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <div class="space-y-8 text-center lg:col-span-7 lg:text-left">
                  <span class="inline-flex items-center space-x-2 rounded-full border border-brand-200 bg-white/80 px-4 py-2 text-xs font-bold text-brand-900 shadow-sm backdrop-blur">
                    <i data-lucide="sparkles" class="w-4 h-4 text-brand-600"></i>
                    <span>Plataforma 100% Inclusiva, Interativa e Gratuita</span>
                  </span>
                  <h1 class="mx-auto max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:mx-0 lg:text-6xl hc-text">
                    Aprenda Libras de forma <span class="text-brand-600">simples</span>, <span class="text-brand-600">prática</span> e acessível
                  </h1>
                  <p class="mx-auto max-w-2xl text-lg leading-8 text-slate-600 lg:mx-0 lg:text-xl">
                    Conecte-se com a comunidade surda, desenvolva habilidades valiosas e promova a inclusão social no Brasil através do nosso mini curso de Língua Brasileira de Sinais.
                  </p>
                  <div class="flex flex-col items-center justify-center gap-4 pt-1 sm:flex-row lg:justify-start">
                    <button onclick="loginDemo()" class="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-4 text-base font-black text-slate-950 shadow-lg shadow-amber-500/25 transition duration-200 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300 sm:w-auto">
                      <i data-lucide="zap" class="w-5 h-5"></i>
                      <span>Acessar como Aluno Demo</span>
                    </button>
                    <button onclick="navigateTo('cadastro')" class="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-brand-700 px-7 py-4 text-base font-extrabold text-white shadow-lg shadow-brand-700/25 transition duration-200 hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300 sm:w-auto">
                      <span>Criar Conta Gratuita</span>
                      <i data-lucide="arrow-right" class="w-5 h-5"></i>
                    </button>
                  </div>
                  <div class="grid grid-cols-1 gap-3 border-t border-slate-200/70 pt-7 text-left sm:grid-cols-3">
                    <div class="rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur">
                      <p class="text-2xl font-black tracking-tight text-brand-900 hc-text">+15.000</p>
                      <p class="mt-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">Alunos ativos</p>
                    </div>
                    <div class="rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur">
                      <p class="text-2xl font-black tracking-tight text-brand-900 hc-text">100%</p>
                      <p class="mt-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">Gratuito e acessível</p>
                    </div>
                    <div class="rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur">
                      <p class="text-2xl font-black tracking-tight text-brand-900 hc-text">10 etapas</p>
                      <p class="mt-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">Trilha completa</p>
                    </div>
                  </div>
                </div>
                <div class="lg:col-span-5">
                  <article class="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-5 shadow-[0_24px_80px_-30px_rgba(30,64,175,0.35)] sm:p-7 hc-card">
                    <div class="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-100/80 blur-3xl"></div>
                    <div class="relative space-y-5">
                      <div class="flex items-center justify-between gap-3">
                        <div>
                          <p class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-700">Sinal em destaque</p>
                          <h2 class="mt-1 text-2xl font-black text-slate-950 hc-text">OLÁ</h2>
                        </div>
                        <span class="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-800">Cumprimento</span>
                      </div>
                      <div class="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-inner">
                        <video class="aspect-[4/3] w-full object-contain" src="https://goiaslibras.educacao.go.gov.br/api/media/ines/palavras/videos/olaSm_Prog001.mp4" poster="https://goiaslibras.educacao.go.gov.br/api/media/ines/mao/cg64.jpg" controls muted playsinline preload="none" aria-label="Demonstração do sinal OLÁ em Libras"></video>
                      </div>
                      <div class="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <p class="max-w-xs text-sm leading-relaxed text-slate-600">Veja o sinal em movimento e pratique com uma referência visual real.</p>
                        <a href="https://goiaslibras.educacao.go.gov.br/sinal/ola" target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 text-xs font-bold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-900">Fonte: GoiásLibras</a>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </section>
            <!-- COMO FUNCIONA SECTION -->
            <section id="como-funciona" class="relative overflow-hidden border-b border-slate-100 bg-white py-20 sm:py-24 hc-bg">
              <div aria-hidden="true" class="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand-50 blur-3xl"></div>
              <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div class="mx-auto mb-14 max-w-3xl space-y-4 text-center">
                  <span class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-brand-800"><i data-lucide="route" class="h-4 w-4"></i>Uma jornada de aprendizagem</span>
                  <h2 class="text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl hc-text">Como funciona a nossa plataforma?</h2>
                  <p class="text-base leading-7 text-slate-600">Do primeiro acesso às aulas ao vivo, veja o que você pode fazer no Aprenda Sinais.</p>
                </div>

                <div class="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700"><i data-lucide="user-round-plus" class="h-6 w-6"></i></span><span class="text-sm font-black text-brand-300">01</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Crie sua conta e perfil</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Cadastre-se para acessar sua área pessoal. Depois, você pode editar seus dados, escrever uma apresentação e adicionar uma foto.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"><i data-lucide="book-open-check" class="h-6 w-6"></i></span><span class="text-sm font-black text-sky-300">02</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Aprenda no seu ritmo</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Siga o mini curso dividido em 10 etapas, com conteúdo visual e explicações para estudar os fundamentos de Libras.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700"><i data-lucide="brain" class="h-6 w-6"></i></span><span class="text-sm font-black text-violet-300">03</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Pratique com exercícios</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Responda aos quizzes das etapas e receba retorno sobre suas respostas para reforçar o conteúdo estudado.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><i data-lucide="chart-no-axes-column-increasing" class="h-6 w-6"></i></span><span class="text-sm font-black text-emerald-300">04</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Acompanhe seu progresso</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Consulte no painel as etapas concluídas, suas tentativas e outros dados de aprendizagem vinculados à sua conta.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700"><i data-lucide="video" class="h-6 w-6"></i></span><span class="text-sm font-black text-rose-300">05</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Participe de aulas online</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Veja as aulas disponíveis, faça sua inscrição e acesse o link do Google Meet quando sua vaga estiver confirmada.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700"><i data-lucide="accessibility" class="h-6 w-6"></i></span><span class="text-sm font-black text-amber-300">06</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Ajuste a visualização</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Use os controles de acessibilidade para aumentar ou reduzir o texto e ativar o alto contraste conforme sua preferência.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700"><i data-lucide="calendar-cog" class="h-6 w-6"></i></span><span class="text-sm font-black text-indigo-300">07</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Gerencie aulas como professor</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Professores podem organizar aulas, definir vagas, consultar inscritos e registrar presenças pelo painel.</p>
                  </article>
                  <article class="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hc-card">
                    <div class="mb-5 flex items-center justify-between"><span class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-700"><i data-lucide="shield-check" class="h-6 w-6"></i></span><span class="text-sm font-black text-orange-300">08</span></div>
                    <h3 class="text-lg font-black text-slate-950 hc-text">Cuide do acesso à sua conta</h3>
                    <p class="mt-3 text-sm leading-6 text-slate-600">Atualize sua senha pelo perfil ou use a recuperação por e-mail caso não consiga entrar.</p>
                  </article>                </div>
              </div>
            </section>
            <!-- FINAL CTA SECTION -->
            <section id="chamada-final" class="relative isolate overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-blue-800 py-20 text-white sm:py-24">
              <div aria-hidden="true" class="pointer-events-none absolute -right-20 -top-28 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl"></div>
              <div aria-hidden="true" class="pointer-events-none absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl"></div>
              <div class="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8">
                <div class="max-w-3xl">
                  <span class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-sky-100"><i data-lucide="sparkles" class="h-4 w-4"></i>Seu próximo passo</span>
                  <h2 class="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">Uma comunicação mais inclusiva começa com você.</h2>
                  <p class="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">Comece gratuitamente, aprenda no seu ritmo e pratique Libras com atividades e aulas da plataforma.</p>
                </div>
                <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <button onclick="navigateTo('cadastro')" class="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-extrabold text-brand-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50">Criar conta gratuita <i data-lucide="arrow-right" class="h-4 w-4"></i></button>
                  <button onclick="loginDemo()" class="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"><i data-lucide="zap" class="h-4 w-4"></i>Explorar como aluno demo</button>
                </div>
              </div>
            </section>
            <!-- PUBLIC FOOTER -->
            </main>
            <footer class="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 mt-auto">
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div class="space-y-4">
                  <div class="flex items-center space-x-2">
                    <div class="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">AS</div>
                    <span class="text-lg font-bold text-white">Aprenda Sinais</span>
                  </div>
                  <p class="text-xs text-slate-400 leading-relaxed">Democratizando a Língua Brasileira de Sinais com tecnologia moderna e acessibilidade universal.</p>
                </div>
                <div>
                  <h4 class="text-white text-xs font-bold uppercase tracking-wider mb-3">Links Rápidos</h4>
                  <ul class="space-y-2 text-xs">
                    <li><button onclick="navigateTo('home')" class="hover:text-white transition">Início</button></li>
                    <li><button onclick="navigateTo('sobre')" class="hover:text-white transition">Sobre nós</button></li>
                    <li><button onclick="loginDemo()" class="hover:text-white transition">Modo Demo</button></li>
                  </ul>
                </div>
                <div>
                  <h4 class="text-white text-xs font-bold uppercase tracking-wider mb-3">Acessibilidade</h4>
                  <ul class="space-y-2 text-xs">
                    <li><button onclick="toggleHighContrast()" class="hover:text-white transition">Alto Contraste</button></li>
                    <li><button onclick="toggleVLibrasWidget()" class="hover:text-white transition">Suporte VLibras</button></li>
                  </ul>
                </div>
                <div>
                  <h4 class="text-white text-xs font-bold uppercase tracking-wider mb-3">Lei nº 10.436/2002</h4>
                  <p class="text-[11px] text-slate-500 leading-relaxed">
                    A LIBRAS é reconhecida como meio legal de comunicação e expressão no território nacional brasileiro.
                  </p>
                </div>
              </div>
              <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-slate-900 text-center text-xs text-slate-600">
                &copy; 2026 Aprenda Sinais — Todos os direitos reservados.
              </div>
            </footer>
          `;

        case 'sobre':
          return `
            <main id="main-content">
              <section class="relative isolate overflow-hidden bg-gradient-to-br from-brand-50 via-white to-sky-50 py-20 sm:py-24 hc-bg">
                <div aria-hidden="true" class="pointer-events-none absolute -right-28 -top-20 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"></div>
                <div class="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                  <div class="mx-auto max-w-3xl space-y-6 text-center">
                    <span class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-800 shadow-sm"><i data-lucide="heart-handshake" class="h-4 w-4"></i>Aprendizagem com propósito</span>
                    <h1 class="text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl hc-text">Sobre o Aprenda Sinais</h1>
                    <p class="text-lg leading-8 text-slate-600">Uma plataforma para aproximar pessoas por meio do aprendizado acessível da Língua Brasileira de Sinais.</p>
                  </div>
                  <div class="mt-12 grid gap-5 md:grid-cols-3">
                    <article class="rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-brand-950/5 hc-card">
                      <span class="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700"><i data-lucide="heart" class="h-6 w-6"></i></span>
                      <h2 class="text-lg font-black text-slate-950 hc-text">Nossa missão</h2>
                      <p class="mt-3 text-sm leading-6 text-slate-600">Facilitar o acesso a conteúdos gratuitos e práticos para quem quer aprender Libras no próprio ritmo.</p>
                    </article>
                    <article class="rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-brand-950/5 hc-card">
                      <span class="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700"><i data-lucide="book-open-check" class="h-6 w-6"></i></span>
                      <h2 class="text-lg font-black text-slate-950 hc-text">Aprendizado prático</h2>
                      <p class="mt-3 text-sm leading-6 text-slate-600">Etapas curtas, atividades e referências visuais ajudam a praticar sinais e acompanhar o progresso.</p>
                    </article>
                    <article class="rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-brand-950/5 hc-card">
                      <span class="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700"><i data-lucide="users-round" class="h-6 w-6"></i></span>
                      <h2 class="text-lg font-black text-slate-950 hc-text">Mais inclusão</h2>
                      <p class="mt-3 text-sm leading-6 text-slate-600">Aprender Libras é um passo para ampliar a comunicação e a participação de mais pessoas.</p>
                    </article>
                  </div>
                  <div class="mt-10 text-center">
                    <button onclick="navigateTo('cadastro')" class="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-brand-700 px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-brand-700/25 transition hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300">Começar a aprender <i data-lucide="arrow-right" class="h-4 w-4"></i></button>
                  </div>
                </div>
              </section>
            </main>
          `;
        case 'login':
          return `
            <main id="main-content">
            <section class="relative bg-gradient-to-br from-slate-50 via-white to-brand-50/70 py-20 flex-grow flex items-center justify-center hc-bg">
              <div class="max-w-md w-full mx-auto px-4">
                <div class="bg-white p-8 sm:p-9 rounded-[2rem] shadow-[0_24px_70px_-28px_rgba(15,23,42,0.28)] border border-slate-200/80 space-y-7 hc-card">
                  <div class="text-center space-y-2">
                    <div class="w-12 h-12 bg-brand-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-md">
                      <i data-lucide="lock" class="w-6 h-6"></i>
                    </div>
                    <h1 class="text-2xl font-black text-slate-900 hc-text">Acesse sua Conta</h1>
                    <p class="text-xs text-slate-500">Entre para continuar sua jornada de aprendizado</p>
                  </div>

                  <!-- 1-Click Fast Login Banner -->
                  <div class="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-2">
                    <p class="text-xs font-bold text-amber-900 flex items-center space-x-1.5">
                      <i data-lucide="sparkles" class="w-4 h-4 text-amber-600"></i>
                      <span>Acesso Instantâneo em 1-Clique:</span>
                    </p>
                    <button onclick="loginDemo()" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-2.5 rounded-xl shadow-sm text-xs transition flex items-center justify-center space-x-2">
                      <i data-lucide="zap" class="w-4 h-4"></i>
                      <span>Acessar como Aluno Demo (Ana Silva)</span>
                    </button>
                  </div>

                  <div>
                    <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">Escolha seu portal</p>
                    <div role="group" aria-label="Tipo de acesso" class="grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-slate-100 p-1.5">
                      <button type="button" id="login-type-student" aria-pressed="true" onclick="setLoginAccessType('aluno')" class="rounded-xl bg-white px-3 py-3 text-xs font-extrabold text-brand-800 shadow-sm ring-1 ring-brand-200 transition">Portal do Aluno</button>
                      <button type="button" id="login-type-teacher" aria-pressed="false" onclick="setLoginAccessType('professor')" class="rounded-xl px-3 py-3 text-xs font-bold text-slate-600 transition hover:bg-white/70">Portal do Professor</button>
                    </div>
                    <input type="hidden" id="login-access-type" value="aluno">
                    <p id="login-access-error" class="mt-2 hidden rounded-lg bg-rose-50 p-2.5 text-xs font-medium text-rose-800" role="alert" aria-live="polite"></p>
                  </div>

                  <form onsubmit="handleLogin(event)" class="space-y-4">
                    <div>
                      <label for="login-email" class="block text-xs font-bold uppercase text-slate-700 mb-1">E-mail</label>
                      <input type="email" id="login-email" placeholder="seu.email@exemplo.com" autocomplete="email" required aria-describedby="login-email-error" oninput="validateLoginField('email')" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none">
                      <p id="login-email-error" class="mt-1 text-xs text-red-600" aria-live="polite"></p>
                    </div>
                    <div>
                      <label for="login-pass" class="block text-xs font-bold uppercase text-slate-700 mb-1">Senha</label>
                      <div class="flex gap-2">
                        <input type="password" id="login-pass" autocomplete="current-password" required aria-describedby="login-pass-error" oninput="validateLoginField('pass')" class="min-w-0 flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none">
                        <button type="button" onclick="togglePasswordVisibility('login-pass', this)" class="px-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-600" aria-label="Mostrar senha">Mostrar</button>
                      </div>
                      <p id="login-pass-error" class="mt-1 text-xs text-red-600" aria-live="polite"></p>
                    </div>

                    <button type="submit" class="w-full min-h-12 bg-brand-700 hover:bg-brand-800 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-brand-700/20 transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300 text-sm">
                      Entrar no Painel
                    </button>
                  </form>

                  <div id="password-recovery" class="hidden rounded-xl border border-brand-200 bg-brand-50 p-4">
                    <form onsubmit="handlePasswordRecovery(event)" class="space-y-3">
                      <label for="recovery-email" class="block text-xs font-bold text-brand-950">Digite seu e-mail para recuperar o acesso</label>
                      <input type="email" id="recovery-email" autocomplete="email" placeholder="seu.email@exemplo.com" required class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                      <p id="recovery-message" class="text-xs text-slate-700" aria-live="polite">Se houver uma conta com esse e-mail, enviaremos um link para redefinir a senha.</p>
                      <button type="submit" class="w-full rounded-lg bg-brand-600 px-3 py-2 text-sm font-bold text-white">Ver informação</button>
                    </form>
                  </div>

                  <div class="pt-4 border-t border-slate-100 text-center">
                    <button onclick="togglePasswordRecovery()" class="block w-full mb-3 text-xs font-bold text-slate-600 hover:text-brand-600">Esqueci minha senha</button>
                    <button onclick="navigateTo('cadastro')" class="text-xs font-bold text-brand-600 hover:underline">
                      Ainda não tem conta? Cadastre-se grátis
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </main>
          `;

        case 'cadastro':
          return `
            <main id="main-content">
            <section class="relative bg-gradient-to-br from-slate-50 via-white to-brand-50/70 py-20 flex-grow flex items-center justify-center hc-bg">
              <div class="max-w-md w-full mx-auto px-4">
                <div class="bg-white p-8 sm:p-9 rounded-[2rem] shadow-[0_24px_70px_-28px_rgba(15,23,42,0.28)] border border-slate-200/80 space-y-7 hc-card">
                  <div class="text-center space-y-2">
                    <h1 class="text-2xl font-black text-slate-900 hc-text">Criar Conta Gratuita</h1>
                    <p class="text-xs text-slate-500">Comece seu aprendizado de LIBRAS em poucos segundos</p>
                  </div>

                  <form onsubmit="handleSignup(event)" class="space-y-4">
                    <div>
                      <label for="signup-name" class="block text-xs font-bold uppercase text-slate-700 mb-1">Nome Completo</label>
                      <input type="text" id="signup-name" placeholder="Seu nome" autocomplete="name" minlength="5" required aria-describedby="signup-name-error" oninput="validateSignupField('name')" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none">
                      <p id="signup-name-error" class="mt-1 text-xs text-red-600" aria-live="polite"></p>
                    </div>
                    <div>
                      <label for="signup-email" class="block text-xs font-bold uppercase text-slate-700 mb-1">E-mail</label>
                      <input type="email" id="signup-email" placeholder="seu.email@exemplo.com" autocomplete="email" required aria-describedby="signup-email-error" oninput="validateSignupField('email')" class="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none">
                      <p id="signup-email-error" class="mt-1 text-xs text-red-600" aria-live="polite"></p>
                    </div>
                    <div>
                      <label for="signup-pass" class="block text-xs font-bold uppercase text-slate-700 mb-1">Senha</label>
                      <div class="flex gap-2">
                        <input type="password" id="signup-pass" placeholder="Mínimo de 8 caracteres" autocomplete="new-password" minlength="8" required aria-describedby="signup-pass-hint signup-pass-error" oninput="validateSignupField('pass'); validateSignupField('confirm'); updatePasswordStrength(this.value)" class="min-w-0 flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none">
                        <button type="button" onclick="togglePasswordVisibility('signup-pass', this)" class="px-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-600" aria-label="Mostrar senha">Mostrar</button>
                      </div>
                      <div class="mt-2" aria-live="polite">
                        <div class="h-1.5 overflow-hidden rounded-full bg-slate-200"><div id="signup-strength-bar" class="h-full w-0 bg-red-500 transition-all"></div></div>
                        <p id="signup-pass-hint" class="mt-1 text-xs text-slate-500">Use pelo menos 8 caracteres.</p>
                      </div>
                      <p id="signup-pass-error" class="mt-1 text-xs text-red-600" aria-live="polite"></p>
                    </div>
                    <div>
                      <label for="signup-pass-confirm" class="block text-xs font-bold uppercase text-slate-700 mb-1">Confirmar Senha</label>
                      <div class="flex gap-2">
                        <input type="password" id="signup-pass-confirm" placeholder="Digite a senha novamente" autocomplete="new-password" required aria-describedby="signup-confirm-error" oninput="validateSignupField('confirm')" class="min-w-0 flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none">
                        <button type="button" onclick="togglePasswordVisibility('signup-pass-confirm', this)" class="px-3 rounded-xl border border-slate-300 text-xs font-bold text-slate-600" aria-label="Mostrar confirmação de senha">Mostrar</button>
                      </div>
                      <p id="signup-confirm-error" class="mt-1 text-xs text-red-600" aria-live="polite"></p>
                    </div>

                    <button type="submit" class="w-full min-h-12 bg-brand-700 hover:bg-brand-800 text-white font-extrabold py-3.5 rounded-xl shadow-lg shadow-brand-700/20 transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-300 text-sm">
                      Criar Conta e Começar
                    </button>
                  </form>

                  <div class="pt-4 border-t border-slate-100 text-center">
                    <button onclick="navigateTo('login')" class="text-xs font-bold text-slate-600 hover:text-brand-600">
                      Já possui uma conta? <span class="text-brand-600">Fazer Login</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </main>
          `;
      }
    }
