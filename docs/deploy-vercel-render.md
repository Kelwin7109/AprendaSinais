# Publicar o Aprenda Sinais

O front-end está neste repositório e a API FastAPI está no repositório separado [AprendaSinais-Backend](https://github.com/Kelwin7109/AprendaSinais-Backend). Publique primeiro a API e o banco na Render; depois use a URL pública da API na configuração do projeto Vercel.

## 1. Preparar o backend na Render

1. Conecte o repositório `AprendaSinais-Backend` à Render. Os arquivos da API ficam na raiz; deixe **Root Directory** vazio.
2. No Web Service, use **Runtime** `Python 3`, **Build Command** `pip install -r requirements.txt` e **Start Command** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. O arquivo `.python-version` fixa Python 3.12.
3. Configure as variáveis de ambiente do serviço:
   - `DATABASE_URL`: URL interna do PostgreSQL da Render, com esquema `postgresql://` (driver `psycopg2-binary`).
   - `JWT_SECRET`: segredo aleatório com pelo menos 32 caracteres. Gere um valor novo e mantenha-o apenas na Render.
   - `FRONTEND_ORIGINS`: origem Vercel do front, por exemplo `https://aprenda-sinais.vercel.app`, sem barra no final. Depois de configurar um domínio próprio, inclua-o separado por vírgula.
   - `TEACHER_SIGNUP_CODE`: código privado forte para liberar cadastros de professor. Configure somente na Render; não coloque no front ou no Git.
   - `PASSWORD_RESET_URL`: URL completa da página de redefinição, por exemplo `https://aprenda-sinais.vercel.app/redefinir-senha`.
   - `RESEND_API_KEY` e `EMAIL_FROM`: configure se quiser habilitar recuperação de senha por e-mail. O remetente precisa estar autorizado no Resend.

4. Faça o deploy e abra `https://URL-DA-API/`. A resposta deve conter `API AprendaSinais no ar.`. A documentação interativa fica em `/docs`.

Para criar uma conta de professor, selecione **Professor** no cadastro e informe o `TEACHER_SIGNUP_CODE`. Sem o código, o cadastro continua como aluno ou é recusado quando Professor é escolhido.

## 2. Publicar o front-end na Vercel

1. Importe o repositório do front-end na Vercel.
2. Deixe **Root Directory** na raiz do repositório. A Vercel detecta Vite; os comandos são `npm run build` e `dist` como diretório de saída.
3. Em **Environment Variables**, crie `VITE_API_URL` com a URL pública da API Render, sem barra no final, por exemplo `https://aprenda-sinais-api.onrender.com`.
4. Faça o deploy. `vercel.json` redireciona rotas do cliente, como `/login`, para o app React.
5. Copie o domínio Vercel definitivo para `FRONTEND_ORIGINS` na Render, salve e faça redeploy/restart do backend. CORS exige a origem exata, incluindo `https://` e sem caminho ou barra final.

Se usar domínios de preview da Vercel, cada origem de preview que precisar acessar a API também deve ser permitida em `FRONTEND_ORIGINS`. Para produção, prefira configurar o domínio estável do projeto.

## 3. Conferir a integração

- Acesse o domínio Vercel, crie uma conta e entre.
- Confirme no navegador que as chamadas à API usam o domínio Render e não `localhost`.
- Consulte `https://URL-DA-API/` para verificar a saúde da API.
- Configure o Resend antes de depender de redefinição de senha por e-mail.

O `VITE_API_URL` é incorporado aos arquivos públicos do front no momento do build. Após alterá-lo na Vercel, faça um novo deploy. Nunca cadastre `JWT_SECRET`, `DATABASE_URL` ou chaves privadas como variáveis `VITE_*`.

O backend cria as tabelas automaticamente ao iniciar. Use PostgreSQL gerenciado para produção; o SQLite local não deve ser usado como armazenamento de produção em um serviço efêmero.
