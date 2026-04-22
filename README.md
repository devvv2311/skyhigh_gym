# SkyHigh Gym

SkyHigh Gym is a MERN fitness website with AI-assisted diet planning, BMI insight, membership customization, trainer management, and an admin dashboard.

## Tech Stack

- Frontend: React + Vite + React Router
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Styling: Custom CSS with Tailwind available in the project

## Project Structure

```text
skyhigh-gym/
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
- `PUT /api/plans/:id` (admin only)
- `DELETE /api/plans/:id` (admin only)
- `GET /api/trainers`
- `POST /api/trainers` (admin only)
- `PUT /api/trainers/:id` (admin only)
- `DELETE /api/trainers/:id` (admin only)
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

- The AI advisor prefers lightweight Ollama models for faster replies.
- Trainer images can be uploaded from the admin panel.
- Admin can create, edit, and delete plans and trainers.
- MongoDB runs in Docker, so you do not need a separate local MongoDB installation for this setup.
- Install Ollama from `https://ollama.com/` and keep it running before starting Docker.
- Admin login is bootstrapped from env credentials on server start. Change the example password before any real deployment.
