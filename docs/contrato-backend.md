# Contrato atual entre o front-end e a API

O front-end usa a API FastAPI em `VITE_API_URL` (local: `http://localhost:8001`). Os caminhos abaixo são relativos a essa URL; atualmente não existe prefixo `/api/v1`.

## Autenticação e erros

- Cadastro: `POST /usuarios`, JSON com `nome`, `email` e `senha`; contas comuns são alunos. Para professor, inclua `papel: "professor"` e `codigoConvite` igual a `TEACHER_SIGNUP_CODE` configurado no backend.
- Login: `POST /usuarios/login`, JSON `{ "email": "ana@example.com", "senha": "..." }`. A resposta contém `accessToken`, `tokenType`, `expiraEm` e `usuario`.
- O front guarda somente o token JWT da sessão no `localStorage` e o envia em chamadas protegidas como `Authorization: Bearer <token>`. Perfil e progresso da conta ficam no backend; o estado local da demonstração é limpo ao autenticar. Não há senha nem segredo JWT no front-end.
- Se uma chamada protegida responder `401`, o cliente apaga o token e encerra a sessão no front. Se a API estiver fora do ar, o token é mantido para tentar novamente depois.
- Encerrar sessão é feito removendo o token no navegador. Como o token é stateless, não há rota de logout no servidor; ele deixa de ser aceito ao expirar.
- Erros usam `{ "error": { "code": "...", "message": "...", "details": ... } }`. Validações retornam `422`, e-mail já cadastrado retorna `409`, credenciais/token inválidos retornam `401`.

## Rotas em uso

| Método | Caminho | Uso |
| --- | --- | --- |
| `GET` | `/` | Verificar se a API está no ar |
| `POST` | `/usuarios` | Criar conta; responde `201` com o usuário |
| `POST` | `/usuarios/login` | Entrar e receber token e usuário |
| `POST` | `/usuarios/recuperar-senha` | Pedir um link de redefinição pelo e-mail |
| `POST` | `/usuarios/redefinir-senha` | Definir nova senha usando o token do link |
| `GET` | `/usuarios/me` | Consultar perfil autenticado |
| `PATCH` | `/usuarios/me` | Editar `nome`, `email`, `bio` e, opcionalmente, senha |
| `GET` | `/usuarios/me/progresso` | Carregar etapas concluídas, etapa atual e tempo de estudo |
| `POST` | `/usuarios/me/progresso/etapas/{etapaId}/concluir` | Salvar etapa e `minutosEstudados` |
| `POST` | `/usuarios/me/tentativas` | Salvar `{ "etapaId": 1, "acertou": true }` e devolver métricas |
| `GET` | `/usuarios/me/analytics` | Carregar métricas de exercício e estudo |
| `GET` | `/usuarios/me/presencas` | Listar presenças da conta autenticada |
| `POST` | `/usuarios/me/presencas` | Salvar `{ "tituloAula": "...", "professor": "...", "duracaoSegundos": 300 }` |

Campos de perfil para trocar senha: envie `senhaAtual` e `novaSenha` junto com os campos que deseja atualizar. O token deve acompanhar todas as rotas `/usuarios/me/...`.

Na recuperação, o primeiro endpoint recebe `{ "email": "ana@example.com" }` e sempre retorna uma mensagem genérica para não revelar se existe uma conta. O e-mail contém um token de uso único; o segundo endpoint recebe `{ "token": "...", "novaSenha": "..." }`. O backend guarda somente o hash do token e ele expira em 30 minutos. O envio usa Resend, configurado apenas no `.env` do backend com `RESEND_API_KEY` e `EMAIL_FROM`.

## CORS e ambiente

O backend lê `FRONTEND_ORIGINS` de seu `.env`, separada por vírgulas. O padrão local permite `http://localhost:5173` e `http://127.0.0.1:5173`. Para outra porta ou endereço, acrescente a origem completa (esquema, host e porta), sem barra ao final, reinicie o backend e mantenha a origem explícita; não use `*`.

No front, copie `.env.example` para `.env.local` e ajuste `VITE_API_URL`. Variáveis `VITE_*` são públicas: não coloque `JWT_SECRET`, credenciais do banco ou outras chaves nelas.

Para a recuperação de senha funcionar, configure no backend `RESEND_API_KEY`, `EMAIL_FROM` e `PASSWORD_RESET_URL`. O remetente precisa estar autorizado na conta Resend. O link padrão aponta para `http://localhost:5173/redefinir-senha`.

## Funcionalidades que continuam locais

O conteúdo de cursos e e-books ainda vem de `src/data.js`; essas telas não consultam endpoints de catálogo. A tela de aula ao vivo registra presença, mas câmera, transmissão e chat são locais/demonstrativos, sem servidor de vídeo ou chat em tempo real. Recuperação de senha por e-mail também depende de um serviço externo ainda não configurado.

O endpoint atual de presença recebe a duração calculada pelo navegador ao sair da sala. Isso serve para a demonstração, mas não comprova presença; uma versão de produção deve registrar entrada e saída no servidor ou usar uma plataforma de aula com registros próprios.

## Papéis de conta

O cadastro cria alunos por padrão. Para uma conta de professor, envie `papel: "professor"` e `codigoConvite`; a API compara o convite com `TEACHER_SIGNUP_CODE`, configurado somente no backend. A resposta de usuário inclui `papel` para direcionar a conta ao painel adequado.