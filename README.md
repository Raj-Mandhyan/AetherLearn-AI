# AetherLearn AI

Universal Generative AI Teaching Agent — MERN stack hackathon project for Hacksprint Kolkata Edition.

## Stack

**Frontend:** React 19, TypeScript, Vite, TailwindCSS, Framer Motion, React Router, TanStack Query, Zustand, Lucide Icons

**Backend:** Node.js, Express 5, TypeScript, Mongoose, JWT, bcrypt, Zod

**Database:** MongoDB Atlas — `ai_teaching_agent` (collections: `users`, `lessons`, `quizzes`)

## Quick Start

### 1. MongoDB Connection

Create `backend/.env` from `backend/.env.example`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ai_teaching_agent?retryWrites=true&w=majority
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5173
```

### 2. Backend

```bash
cd backend
npm install
npm run dev
```

API runs at `http://localhost:5000`

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Pages

| Page | Route | Auth |
|------|-------|------|
| Landing | `/` | Public |
| Login | `/login` | Guest |
| Signup | `/signup` | Guest |
| Onboarding | `/onboarding` | Protected |
| Dashboard | `/dashboard` | Protected |
| Create Lesson | `/create` | Protected |
| AI Generation | `/generate/:id` | Protected |
| Lesson Viewer | `/lesson/:id` | Protected |
| Quiz | `/quiz/:lessonId` | Protected |
| Teacher Mode | `/teacher/:id` | Protected |
| History | `/history` | Protected |
| Export Center | `/export` | Protected |
| Profile | `/profile` | Protected |
| Settings | `/settings` | Protected |
| 404 | `*` | Public |

## API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
PUT    /api/users/preferences
PUT    /api/users/accessibility
POST   /api/lessons/generate
GET    /api/lessons/:id/status
GET    /api/lessons/:id
GET    /api/lessons/history
DELETE /api/lessons/:id
POST   /api/lessons/:id/duplicate
PUT    /api/lessons/:id
POST   /api/lessons/:id/regenerate-diagram
POST   /api/lessons/:id/regenerate-quiz
GET    /api/quizzes/:lessonId
POST   /api/quizzes/:lessonId/submit
GET    /api/export/pdf/:lessonId
GET    /api/export/audio/:lessonId
GET    /api/export/video/:lessonId
```

## MongoDB Compass Setup

Database: `ai_teaching_agent`

Indexes:
- `users.email` — unique
- `lessons.userId` — index
- `lessons.createdAt` — descending
- `quizzes.lessonId` — index

## AI Integration

The backend includes a smart content generation pipeline. To connect real AI:

1. Add `OPENAI_API_KEY` or `GEMINI_API_KEY` to `backend/.env`
2. Extend `backend/src/services/aiService.ts` to call the API

Currently uses structured mock generation for reliable demo without API keys.
