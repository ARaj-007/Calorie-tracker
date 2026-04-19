# LLM models for food parsing

This app estimates **kcal + macros** from free text using structured JSON from an LLM. The code is **vendor-agnostic**: the same flow runs for **Gemini** (cloud, free tier friendly) or **Ollama** (local, \$0 marginal cost).

Configuration lives in `.env.local` (see [`.env.example`](../.env.example)).

---

## Gemini (default cloud path)

1. Create an API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Set in `.env.local`:

   ```bash
   LLM_PROVIDER=gemini
   GEMINI_API_KEY=your_key_here
   ```

3. Optional: `GEMINI_MODEL` — defaults to `gemini-2.0-flash`. You can switch to another **Gemini API** model id supported by `@ai-sdk/google` (see [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) for free-tier limits and billing rules).

**Notes**

- Quotas and data handling follow Google’s current terms for the developer API.
- If a model rejects structured output, try a newer Flash variant or reduce prompt length.

---

## Ollama (local, zero API cost)

[Ollama](https://ollama.com) runs open models on your machine and exposes an **OpenAI-compatible** HTTP API.

### 1. Install Ollama

Follow the official install steps for macOS / Linux / Windows from [ollama.com](https://ollama.com).

### 2. Pull a model

In a terminal:

```bash
ollama pull llama3.2
```

Other reasonable defaults for JSON-ish behavior: `llama3.1`, `mistral`, `qwen2.5`. Smaller models are faster but less reliable on strict structured output.

### 3. Run the server

Usually Ollama listens on `http://127.0.0.1:11434`. The OpenAI-compatible base URL for the AI SDK is:

```text
http://127.0.0.1:11434/v1
```

### 4. Point the app at Ollama

In `.env.local`:

```bash
LLM_PROVIDER=ollama
OLLAMA_MODEL=llama3.2
# Optional if you use the default:
# OLLAMA_BASE_URL=http://127.0.0.1:11434/v1
```

Restart `npm run dev` after changing env vars.

### 5. Troubleshooting

| Symptom | What to check |
|--------|----------------|
| Connection refused | `ollama serve` running; correct `OLLAMA_BASE_URL`. |
| Empty or invalid JSON | Use a larger instruct model; retry; shorten the food description. |
| Very slow first request | Model is loading into memory; later requests are faster. |

---

## How the app uses the model

- **Input:** arbitrary user text (any language or shorthand).
- **Output:** fixed JSON fields (`title`, `kcal`, `macros`, `serving`) validated with **Zod** before the UI or database sees them.
- **Persistence:** confirmed logs go to **SQLite** (`food_logs`), including optional `llm_provider` and `model` for debugging.

For architecture diagrams, see [KNOWLEDGE_BASE.md](../KNOWLEDGE_BASE.md).
