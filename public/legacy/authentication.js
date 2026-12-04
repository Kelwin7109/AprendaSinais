/* ==========================================================================
       AUTHENTICATION & FORM HANDLERS
       ========================================================================== */

    let selectedProfilePhoto = null;

    function setProfilePhotoMessage(message, isError = false) {
      const output = document.getElementById('profile-photo-message');
      if (!output) return;
      output.textContent = message;
      output.classList.toggle('hidden', !message);
      output.classList.toggle('text-rose-700', isError);
      output.classList.toggle('text-emerald-700', !isError);
    }

    function handleProfilePhotoPreview(event) {
      const file = event.target.files?.[0];
      const preview = document.getElementById('profile-avatar-preview');
      selectedProfilePhoto = null;
      setProfilePhotoMessage('');
      if (!file) return;
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
        event.target.value = '';
        setProfilePhotoMessage('Selecione PNG, JPG ou WebP de até 5 MB.', true);
        return;
      }
      selectedProfilePhoto = file;
      const reader = new FileReader();
      reader.onload = () => {
        if (!preview || typeof reader.result !== 'string') return;
        preview.innerHTML = `<img src="${reader.result}" alt="Prévia da foto de perfil" class="h-full w-full object-cover">`;
      };
      reader.onerror = () => setProfilePhotoMessage('Não foi possível abrir esta imagem.', true);
      reader.readAsDataURL(file);
    }

    async function handleProfilePhotoUpload() {
      if (!selectedProfilePhoto) {
        setProfilePhotoMessage('Escolha uma imagem antes de salvar.', true);
        return;
      }
      const button = document.querySelector('#profile-photo-file')?.parentElement?.querySelector('button');
      if (button) button.disabled = true;
      setProfilePhotoMessage('Enviando imagem…');
      try {
        const imagemBase64 = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Imagem inválida.'));
          reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
          reader.readAsDataURL(selectedProfilePhoto);
        });
        const usuario = await window.aprendaApi.request('/usuarios/me/foto', {
          method: 'POST',
          body: { imagemBase64 },
        });
        window.setAuthenticatedUserFromApi(usuario);
        selectedProfilePhoto = null;
        window.navigateTo('perfil');
        window.showToast?.('Foto de perfil atualizada.', 'success');
      } catch (error) {
        setProfilePhotoMessage(error.message || 'Não foi possível salvar a foto.', true);
      } finally {
        if (button) button.disabled = false;
      }
    }


    function setLoginAccessType(tipo) {
      if (!['aluno', 'professor'].includes(tipo)) return;
      const isTeacher = tipo === 'professor';
      const studentButton = document.getElementById('login-type-student');
      const teacherButton = document.getElementById('login-type-teacher');
      const selection = document.getElementById('login-access-type');
      if (!studentButton || !teacherButton || !selection) return;

      selection.value = tipo;
      studentButton.setAttribute('aria-pressed', String(!isTeacher));
      teacherButton.setAttribute('aria-pressed', String(isTeacher));
      studentButton.className = isTeacher
        ? 'rounded-xl px-3 py-3 text-xs font-bold text-slate-600 transition hover:bg-white/70'
        : 'rounded-xl bg-white px-3 py-3 text-xs font-extrabold text-brand-800 shadow-sm ring-1 ring-brand-200 transition';
      teacherButton.className = isTeacher
        ? 'rounded-xl bg-white px-3 py-3 text-xs font-extrabold text-brand-800 shadow-sm ring-1 ring-brand-200 transition'
        : 'rounded-xl px-3 py-3 text-xs font-bold text-slate-600 transition hover:bg-white/70';
      showLoginAccessError('');
    }

    function showLoginAccessError(message) {
      const error = document.getElementById('login-access-error');
      if (!error) return;
      error.textContent = message;
      error.classList.toggle('hidden', !message);
    }

    async function handleLogin(e) {
      e.preventDefault();
      const form = e.currentTarget;
      const submitButton = form.querySelector('button[type="submit"]');
      const submitLabel = submitButton?.textContent;
      validateLoginField('email');
      validateLoginField('pass');
      if (!form.reportValidity()) return;
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Entrando…';
      }
      try {
        const sessao = await window.aprendaApi.request('/usuarios/login', {
          method: 'POST',
          body: {
            email: document.getElementById('login-email').value.trim(),
            senha: document.getElementById('login-pass').value,
          },
        });
        const tipoSelecionado = document.getElementById('login-access-type')?.value || 'aluno';
        const papelCadastrado = sessao.usuario?.papel || 'aluno';
        if (tipoSelecionado !== papelCadastrado) {
          const portalSelecionado = tipoSelecionado === 'professor' ? 'Professor' : 'Aluno';
          const portalCadastrado = papelCadastrado === 'professor' ? 'professor' : 'aluno';
          showLoginAccessError(`O Portal do ${portalSelecionado} não corresponde a esta conta. Ela está cadastrada como ${portalCadastrado}. Altere o portal ou use a conta correta.`);
          return;
        }
        showLoginAccessError('');
        window.aprendaApi.setAccessToken(sessao.accessToken);
        window.setAuthenticatedUserFromApi(sessao.usuario);
        showToast(`Bem-vinda, ${sessao.usuario.nome}!`, 'success');
        navigateTo(sessao.usuario.papel === 'professor' ? 'painel-professor' : 'dashboard');
        const resultados = await Promise.allSettled([
          window.aprendaApi.request('/usuarios/me/progresso'),
          window.aprendaApi.request('/usuarios/me/analytics'),
        ]);
        if (resultados[0].status === 'fulfilled') window.setProgressFromApi(resultados[0].value);
        if (resultados[1].status === 'fulfilled') window.setAnalyticsFromApi(resultados[1].value);
      } catch (error) {
        showToast(error.message || 'Não foi possível entrar na conta.', 'warning');
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = submitLabel;
        }
      }
    }

    function validateLoginField(field) {
      const input = document.getElementById(field === 'email' ? 'login-email' : 'login-pass');
      const error = document.getElementById(field === 'email' ? 'login-email-error' : 'login-pass-error');
      if (!input || !error) return true;
      // Clear a previous custom error before checking built-in validity.
      // Otherwise validity.valid stays false after the email is corrected.
      input.setCustomValidity('');
      const message = !input.value.trim()
        ? (field === 'email' ? 'Informe seu e-mail.' : 'Informe sua senha.')
        : (field === 'email' && !input.validity.valid ? 'Digite um endereço de e-mail válido.' : '');
      input.setCustomValidity(message);
      error.textContent = message;
      return !message;
    }

    function togglePasswordVisibility(inputId, button) {
      const input = document.getElementById(inputId);
      if (!input) return;
      const showing = input.type === 'password';
      input.type = showing ? 'text' : 'password';
      button.textContent = showing ? 'Ocultar' : 'Mostrar';
      button.setAttribute('aria-label', showing ? 'Ocultar senha' : 'Mostrar senha');
    }

    function updatePasswordStrength(password) {
      const bar = document.getElementById('signup-strength-bar');
      const hint = document.getElementById('signup-pass-hint');
      if (!bar || !hint) return;
      if (!password) {
        bar.style.width = '0%';
        hint.textContent = 'Use pelo menos 8 caracteres.';
        return;
      }

      const checks = [password.length >= 8, /[a-z]/.test(password) && /[A-Z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)];
      const score = checks.filter(Boolean).length;
      const levels = [
        { label: 'Fraca: aumente o tamanho e misture tipos de caracteres.', width: '25%', color: 'bg-red-500' },
        { label: 'Razoável: tente adicionar letras maiúsculas, números ou símbolos.', width: '50%', color: 'bg-orange-500' },
        { label: 'Boa: mais uma combinação diferente pode fortalecê-la.', width: '75%', color: 'bg-amber-500' },
        { label: 'Forte: boa combinação de tamanho e caracteres.', width: '100%', color: 'bg-green-600' }
      ];
      const level = levels[score - 1] || levels[0];
      bar.style.width = level.width;
      bar.className = `h-full transition-all ${level.color}`;
      hint.textContent = level.label;
    }

    function toggleSignupRole() {
      const role = document.getElementById('signup-role')?.value || 'aluno';
      const wrapper = document.getElementById('signup-teacher-code-wrap');
      const codeInput = document.getElementById('signup-teacher-code');
      const precisaDeCodigo = role === 'professor';
      wrapper?.classList.toggle('hidden', !precisaDeCodigo);
      if (codeInput) {
        codeInput.required = precisaDeCodigo;
        if (!precisaDeCodigo) codeInput.value = '';
      }
    }

    function togglePasswordRecovery() {
      const panel = document.getElementById('password-recovery');
      if (!panel) return;
      panel.classList.toggle('hidden');
      const loginEmail = document.getElementById('login-email')?.value.trim();
      const recoveryEmail = document.getElementById('recovery-email');
      if (!panel.classList.contains('hidden') && loginEmail && recoveryEmail) recoveryEmail.value = loginEmail;
      if (!panel.classList.contains('hidden')) recoveryEmail?.focus();
    }

    async function handlePasswordRecovery(e) {
      e.preventDefault();
      if (!e.currentTarget.reportValidity()) return;
      const message = document.getElementById('recovery-message');
      const email = document.getElementById('recovery-email').value.trim();
      message.textContent = 'Enviando a solicitação...';
      try {
        const result = await window.aprendaApi.request('/usuarios/recuperar-senha', {
          method: 'POST',
          body: { email },
        });
        message.textContent = result.mensagem;
        showToast('Se houver uma conta, o link será enviado por e-mail.', 'success');
      } catch (error) {
        message.textContent = error.message || 'Não foi possível solicitar a redefinição agora.';
        showToast(message.textContent, 'warning');
      }
    }

    function validateSignupField(field) {
      const inputIds = { name: 'signup-name', email: 'signup-email', pass: 'signup-pass', confirm: 'signup-pass-confirm' };
      const errorIds = { name: 'signup-name-error', email: 'signup-email-error', pass: 'signup-pass-error', confirm: 'signup-confirm-error' };
      const input = document.getElementById(inputIds[field]);
      const error = document.getElementById(errorIds[field]);
      if (!input || !error) return true;

      let message = '';
      if (field === 'name') {
        const nameParts = input.value.trim().split(/\s+/).filter(Boolean);
        if (input.value.trim() && (nameParts.length < 2 || nameParts.some((part) => part.length < 2))) {
          message = 'Informe nome e sobrenome.';
        }
      } else if (field === 'pass' && input.value && input.value.length < 8) {
        message = 'A senha precisa ter pelo menos 8 caracteres.';
      } else if (field === 'confirm') {
        const password = document.getElementById('signup-pass')?.value;
        if (input.value && input.value !== password) message = 'As senhas não coincidem.';
      }

      input.setCustomValidity(message);
      error.textContent = message;
      return !message;
    }

    async function handleSignup(e) {
      e.preventDefault();
      ['name', 'email', 'pass', 'confirm'].forEach(validateSignupField);
      if (!e.currentTarget.reportValidity()) return;

      const name = document.getElementById('signup-name').value.trim().replace(/\s+/g, ' ');
      const email = document.getElementById('signup-email').value.trim();
      const password = document.getElementById('signup-pass').value;
      const papel = document.getElementById('signup-role')?.value || 'aluno';
      const codigoConvite = document.getElementById('signup-teacher-code')?.value || '';
      let contaCriada = false;
      try {
        await window.aprendaApi.request('/usuarios', {
          method: 'POST',
          body: { nome: name, email, senha: password, papel, codigoConvite },
        });
        contaCriada = true;
        const sessao = await window.aprendaApi.request('/usuarios/login', {
          method: 'POST',
          body: { email, senha: password },
        });
        window.aprendaApi.setAccessToken(sessao.accessToken);
        window.setAuthenticatedUserFromApi(sessao.usuario);

        const resultados = await Promise.allSettled([
          window.aprendaApi.request('/usuarios/me/progresso'),
          window.aprendaApi.request('/usuarios/me/analytics'),
          window.aprendaApi.request('/usuarios/me/presencas'),
        ]);
        if (resultados[0].status === 'fulfilled') window.setProgressFromApi(resultados[0].value);
        if (resultados[1].status === 'fulfilled') window.setAnalyticsFromApi(resultados[1].value);
        if (resultados[2].status === 'fulfilled') window.setAttendanceFromApi(resultados[2].value);

        showToast(`Bem-vindo(a), ${sessao.usuario.nome}!`, 'success');
        navigateTo(sessao.usuario.papel === 'professor' ? 'painel-professor' : 'dashboard');
      } catch (error) {
        if (contaCriada) {
          showToast('Conta criada, mas não foi possível iniciar a sessão. Entre com seu e-mail e senha.', 'warning');
          navigateTo('login');
          window.setTimeout(() => {
            const loginEmail = document.getElementById('login-email');
            if (loginEmail) loginEmail.value = email;
          }, 0);
          return;
        }
        showToast(error.message || 'Não foi possível criar a conta.', 'warning');
      }
    }

    function handleLogout() {
      window.aprendaApi?.clearAccessToken();
      window.clearAuthenticatedUserFromApi?.();
      showToast('Sessão encerrada com segurança.', 'info');
      navigateTo('home');
    }

    async function handleSaveProfile(e) {
      e.preventDefault();
      try {
        const dados = {
          nome: document.getElementById('profile-name').value,
          email: document.getElementById('profile-email').value,
          bio: document.getElementById('profile-bio').value,
        };
        const usuario = await window.aprendaApi.request('/usuarios/me', {
          method: 'PATCH',
          body: dados,
        });
        window.setAuthenticatedUserFromApi(usuario);
        showToast('Perfil atualizado com sucesso!', 'success');
        navigateTo('perfil');
      } catch (error) {
        showToast(error.message || 'Não foi possível atualizar o perfil.', 'warning');
      }
    }

    async function handleChangePassword(e) {
      e.preventDefault();
      try {
        await window.aprendaApi.request('/usuarios/me', {
          method: 'PATCH',
          body: {
            senhaAtual: document.getElementById('profile-current-password').value,
            novaSenha: document.getElementById('profile-new-password').value,
          },
        });
        document.getElementById('profile-current-password').value = '';
        document.getElementById('profile-new-password').value = '';
        showToast('Senha alterada com sucesso!', 'success');
      } catch (error) {
        showToast(error.message || 'Não foi possível alterar a senha.', 'warning');
      }
    }
