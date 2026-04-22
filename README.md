# SkyHigh Gym & Fitness

A premium-looking MERN gym website with routed pages, AI advisor tools, a custom membership builder, admin message view, and smooth Apple-style scroll animations.

## Tech Stack

- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Styling: Tailwind available, custom component CSS used for this upgrade

## Project Structure

```text
skyhigh-gym-fitness/
  client/
  server/
```

## Run With Docker

1. Create a root `.env` file from `.env.example`
2. Install Ollama on your machine and start it
3. Pull the lightweight Ollama models used by default:

```bash
ollama pull qwen2.5:0.5b
ollama pull llama3.2:1b
```

4. Start the full stack:

```bash
docker compose up --build
```

5. Open:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5001`

## Environment Variables

Root `.env`:

```env
OLLAMA_BASE_URL=http://host.docker.internal:11434
OLLAMA_MODEL=qwen2.5:0.5b
OLLAMA_FALLBACK_MODEL=llama3.2:1b
AUTH_SECRET=change-this-to-a-long-random-secret
ADMIN_NAME=SkyHigh Admin
ADMIN_EMAIL=admin@skyhigh.local
ADMIN_PASSWORD=ChangeThisAdminPassword123!
```

The Docker stack already wires these service values internally:

```env
PORT=5000
MONGO_URI=mongodb://mongo:27017/skyhigh-gym
CLIENT_URL=http://localhost:5173
VITE_API_URL=http://localhost:5001/api
```

## API Routes

- `GET /api/plans`
- `POST /api/plans` (admin only)
- `GET /api/trainers`
- `POST /api/trainers` (admin only)
- `GET /api/contact` (admin only)
- `POST /api/contact`
- `GET /api/custom-plans` (admin only)
- `GET /api/custom-plans/mine` (signed-in user only)
- `POST /api/custom-plans` (signed-in user only)
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/admin/login`
- `GET /api/auth/me`
- `POST /api/ai/diet`
- `POST /api/ai/plan`

## Frontend Routes

- `/`
- `/plans`
- `/trainers`
- `/contact`
- `/customize`
- `/ai-advisor`
- `/login`
- `/signup`
- `/dashboard`
- `/admin/login`
- `/admin`

## Notes

- The design uses `#080808`, `#161616`, `#d8d8d8`, and accent `#c8f135`.
- Fonts are `Bebas Neue` for headings and `DM Sans` for body text.
- Scroll reveals use a custom `useReveal` hook with IntersectionObserver.
- The AI Advisor now calls Ollama through the Express backend and expects JSON-only responses.
- The default AI setup now prefers lightweight Ollama models for faster replies.
- MongoDB runs in Docker, so you do not need a local MongoDB installation for this setup.
- Install Ollama from `https://ollama.com/` and keep it running before you start Docker.
- Admin login is bootstrapped from the env credentials on server start. Change the example admin password before deploying anywhere public.
