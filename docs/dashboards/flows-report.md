# The AI Engineer Challenge — Flows Report

Generated: 2026-06-29

## Sommario

| | |
|---|---|
| Pipeline | 2 |
| DB flows | 0 |
| I/O esterni | 4 |
| Warning | 0 |

Il progetto è **stateless** — nessun database in scope. Tutti i flussi sono chiamate a sistemi esterni.

---

## Pipeline: FastAPI Backend

**Entrypoint:** `api/index.py`  
**Schedule:** manual (serverless, on-request)

### Sistemi esterni

| Sistema | Operazione | Evidence |
|---|---|---|
| Anthropic / Claude API | EXTERNAL — http_out POST /messages | `api/index.py:56-72` |
| Vercel | EXTERNAL — deploy serverless | `vercel.json:1-9` |

### Endpoint esposti

| Path | Method | Auth |
|---|---|---|
| `/` | GET | No |
| `/api/chat` | POST | No |

---

## Pipeline: Next.js API Route

**Entrypoint:** `frontend/app/api/chat/route.ts`  
**Schedule:** manual (serverless, on-request)

### Sistemi esterni

| Sistema | Operazione | Evidence |
|---|---|---|
| Anthropic / Claude API | EXTERNAL — http_out POST /messages | `frontend/app/api/chat/route.ts:30-50` |
| Vercel | EXTERNAL — deploy serverless | `vercel.json:1-9` |

### Endpoint esposti

| Path | Method | Auth |
|---|---|---|
| `/api/chat` | POST | No |

---

## Warning

Nessun warning.

---

## Note architetturali

- Entrambe le pipeline implementano la **stessa logica** (`POST /api/chat` → Claude API) in due runtime diversi (Python/FastAPI e TypeScript/Next.js).
- Il progetto è **deployed su Vercel**: solo il layer Next.js viene servito in produzione (vedi `vercel.json`). Il FastAPI backend è disponibile via `api/index.py` come funzione serverless Vercel.
- Nessuna persistenza: ogni richiesta è indipendente, nessun DB o cache.
