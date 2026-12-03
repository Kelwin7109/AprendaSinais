# Aprenda Sinais

Front-end React/Vite do Aprenda Sinais. O backend FastAPI fica na pasta `backend/` deste projeto e será publicado pelo repositório separado `AprendaSinais-Backend`.

## Executar localmente

Instale Node.js e Python 3.12. Configure o backend seguindo o README da pasta dele; ele inicia na porta 8001. Depois, nesta pasta do front-end:

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

O Vite normalmente inicia em `http://localhost:5173`. `VITE_API_URL` no `.env.local` deve apontar para `http://localhost:8001`. Se mudar a origem/porta do front, acrescente-a a `FRONTEND_ORIGINS` no `.env` do backend e reinicie a API.

## Integração com a API

Cadastro, login, consulta/edição de perfil, progresso de etapas, tentativas, analytics e registro de presença usam a API quando há uma sessão autenticada. O front mantém somente o JWT da sessão no `localStorage` e o envia em `Authorization: Bearer ...`; um `401` remove o token e encerra a sessão. O segredo JWT e as credenciais do banco ficam somente no `.env` do backend; nunca coloque esses valores em variáveis `VITE_*`.

Cursos e e-books continuam definidos em `src/data.js`, sem catálogo na API. Câmera, chat e transmissão ao vivo são demonstrativos. A recuperação de senha usa Resend; o backend precisa ter `RESEND_API_KEY` e um remetente autorizado em seu `.env`. Veja o contrato atual em `docs/contrato-backend.md`.

No cadastro, as contas são de aluno por padrão. Para criar professores, configure o código privado TEACHER_SIGNUP_CODE somente na Render; quem se cadastrar como professor precisa informar esse convite.

## Build

```powershell
npm run build
npm run preview
```

Arquivos gerados são salvos em `dist/`. O Tailwind CSS, Chart.js e Lucide carregados por CDN e scripts legados de `public/legacy/` preservam as funcionalidades já existentes.
