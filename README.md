# Just Talk

Arena de voz gamificada para a prática da conversação em língua inglesa.

## Arranque local

Use Node.js 24 LTS, npm e Python 3.12 ou superior.

### Frontend

A partir da raiz do repositório:

```sh
cd frontend
npm ci
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

### Backend

Num segundo terminal, a partir da raiz do repositório:

```sh
cd backend
python -m venv .venv
```

No PowerShell:

```powershell
.\.venv\Scripts\python.exe -m pip install -e ".[dev]"
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload
```

No Linux ou macOS:

```sh
.venv/bin/python -m pip install -e ".[dev]"
.venv/bin/python -m uvicorn app.main:app --reload
```

A API responde em [GET /health](http://127.0.0.1:8000/health) com HTTP 200 e `{"status":"ok"}`. O [OpenAPI interactivo](http://127.0.0.1:8000/docs) está disponível no mesmo servidor.

## Base de dados local

Use Docker com o plugin Compose. Na raiz do repositório, crie o ficheiro local de configuração a partir de `.env.example`.

```powershell
Copy-Item .env.example .env
docker compose up -d --wait db
```

No Linux ou macOS, use `cp .env.example .env` para criar a cópia. O PostgreSQL 16 ouve em `127.0.0.1:5432` e guarda os dados no volume `postgres_data`. Se alterar a porta ou as credenciais em `.env`, actualize também `DATABASE_URL`. Quando existir no ambiente do processo, `DATABASE_URL` tem precedência sobre o ficheiro local.

Com o ambiente virtual e as dependências do backend já instalados, aplique a migração a partir de `backend/`.

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe -m alembic current
```

No Linux ou macOS, use `.venv/bin/python` nos mesmos comandos. A revisão `0001_create_users` cria a tabela `users`. Use `docker compose down` para parar a base de dados e conservar o volume.

## Verificações

| Pasta | Verificar | Formatar |
| --- | --- | --- |
| `frontend/` | `npm run lint`, `npm run format:check`, `npm test`, `npm run build` | `npm run format` |
| `backend/` | `python -m ruff check .`, `python -m ruff format --check .`, `python -m pytest` | `python -m ruff format .` |

Para os comandos do backend, use o Python do ambiente virtual criado acima.

## Integração contínua

O CI corre nos pull requests para `main` e nos pushes para essa branch. O check **CI Just Talk** reúne as verificações do frontend e do backend. No backend, o CI aplica as migrações a um PostgreSQL 16 temporário e publica o relatório de cobertura em **Actions**.

Para repetir o teste de integração localmente, aplique as migrações numa base PostgreSQL 16 de teste e defina `TEST_DATABASE_URL` com o endereço dessa base antes de correr `pytest`.

[Como contribuir](CONTRIBUTING.md) · [Gestão do projecto](docs/gestao/README.md)
