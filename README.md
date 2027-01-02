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

## Verificações

| Pasta | Verificar | Formatar |
| --- | --- | --- |
| `frontend/` | `npm run lint`, `npm run format:check`, `npm run build` | `npm run format` |
| `backend/` | `python -m ruff check .`, `python -m ruff format --check .`, `python -m pytest` | `python -m ruff format .` |

Para os comandos do backend, use o Python do ambiente virtual criado acima.

[Como contribuir](CONTRIBUTING.md) · [Gestão do projecto](docs/gestao/README.md)
