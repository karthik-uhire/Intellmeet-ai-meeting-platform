# IntellMeet — AI-Powered Enterprise Meeting & Collaboration Platform

```
██╗███╗   ██╗████████╗███████╗██╗     ██╗     ███╗   ███╗███████╗███████╗████████╗
██║████╗  ██║╚══██╔══╝██╔════╝██║     ██║     ████╗ ████║██╔════╝██╔════╝╚══██╔══╝
██║██╔██╗ ██║   ██║   █████╗  ██║     ██║     ██╔████╔██║█████╗  █████╗     ██║   
██║██║╚██╗██║   ██║   ██╔══╝  ██║     ██║     ██║╚██╔╝██║██╔══╝  ██╔══╝     ██║   
██║██║ ╚████║   ██║   ███████╗███████╗███████╗██║ ╚═╝ ██║███████╗███████╗   ██║   
╚═╝╚═╝  ╚═══╝   ╚═╝   ╚══════╝╚══════╝╚══════╝╚═╝     ╚═╝╚══════╝╚══════╝   ╚═╝
```

IntellMeet is a production-grade, full-stack enterprise meeting and collaboration platform by **Zidio Development**. It combines real-time WebRTC-based video conferencing with AI meeting intelligence (auto-transcription, summary generation, and action item extraction), team workspaces, interactive Kanban task boards, real-time messaging, and deep productivity analytics.

---

## 🛠️ Repository Architecture

This repository is organized as a unified monorepo structure:
- **Root Directory (`/`)**: Main Frontend Application (React 19 + TypeScript + Vite + Tailwind CSS 4.x + Zustand)
- **`backend/` Directory**: Backend API & Server (Node.js + Express + MongoDB + Socket.io + Redis + OpenAI)
- **`frontend/` Directory**: Legacy template/skeleton folder (the active frontend is run directly from the root workspace directory)

```
.
├── backend/                  # Node.js + Express API server
│   ├── src/
│   │   ├── config/           # Database, Redis, Cloudinary, and env configurations
│   │   ├── controllers/      # Route controllers (business logic)
│   │   ├── middleware/       # Auth guards, error handlers, upload helpers, rate limiters
│   │   ├── models/           # Mongoose schemas (User, Team, Meeting, Message, Task, Notification)
│   │   ├── routes/           # REST API routes (v1 namespace)
│   │   ├── services/         # Third-party integrations (OpenAI, Nodemailer, Redis cache)
│   │   ├── socket/           # Socket.io namespaces for signaling, presence, notifications
│   │   ├── utils/            # Shared helper functions
│   │   └── seeders/          # Database seeding scripts for demo environments
│   ├── Dockerfile            # Container definition for the backend
│   └── server.js             # API entrypoint
├── src/                      # Active React Frontend application (at Root)
│   ├── components/           # Reusable UI widgets and layout modules
│   ├── data/                 # Static data constants and local mock items
│   ├── pages/                # Page components (Dashboard, Lobby, Room, Analytics, Kanban, etc.)
│   ├── services/             # Axios API services and authentication helpers
│   ├── store/                # Zustand global state management
│   ├── utils/                # Date and styling utilities
│   ├── App.tsx               # Root component & page router
│   └── main.tsx              # Application mount point
├── package.json              # Frontend package dependencies and scripts
├── vite.config.ts            # Vite build and reverse proxy configuration
└── tsconfig.json             # TypeScript configuration
```

---

## 🚀 Key Features

### 💻 Frontend
- **Personalized Workspace Dashboard**: View upcoming meetings, assigned Kanban tasks, pending notifications, and productivity logs.
- **Dynamic Meeting Lobby & WebRTC Video Rooms**: Join or host instantly with features like microphone controls, camera toggling, and live screen sharing.
- **Collaborative Kanban Boards**: Drag-and-drop task workflow with support for details, attachments, comments, and member assignments.
- **Team Workspace Rooms**: Organize members, invite others using unique join codes, and control workspace settings.
- **Real-Time Interactive Chat**: Chat during meetings or workspace channels with support for emojis and formatting.
- **Smart Analytics Suite**: Visualization of individual and team productivity, meeting frequency, and completed tasks using Recharts.
- **Beautiful & Modern UI**: Built with a sleek glassmorphic theme, dark mode meshes, and fluid micro-animations powered by Framer Motion.

### ⚙️ Backend & AI
- **AI Meeting Intelligence**: Seamless integration with OpenAI API to auto-transcribe calls, summarize transcripts, and auto-detect action items.
- **Real-Time Signaling & Presence**: Websocket connections via Socket.io handling WebRTC SDP offers/answers, ice candidates, active speaker tracking, and online presence status.
- **Secure Authentication System**: JWT credentials stored in secure, `httpOnly` cookies with custom refresh token rotation for optimal safety.
- **Multi-Level Caching**: Redis-backed token blacklist and fast-access data queries.
- **Secure File Storage**: Cloudinary integration for secure avatar images and task attachments.
- **Automatic Fallbacks**: Connection managers that fall back to in-memory databases (via MongoDB Memory Server) if local servers are unavailable.

---

## 🛡️ Security Features

- 🔑 **httpOnly Cookies**: Stores Access & Refresh JWTs to protect against XSS token extraction.
- 🔄 **Refresh Token Rotation**: Rotates keys upon every session renewal to mitigate token replay attacks.
- 🛡️ **Helmet Headers**: Secures HTTP response headers against clickjacking, sniff attacks, and frame loading.
- 🚫 **Sanitization Middleware**: Utilizes `express-mongo-sanitize` to defend against NoSQL injection vectors.
- 🚦 **Rate Limiting**: Custom limits (General API: 100 reqs/15m, Auth: 10 reqs/15m, AI: 20 reqs/hr) to defend against DDoS and brute force.
- 🔒 **Bcrypt Hashing**: Secure password hashing with salt rounds set to 12.

---

## ⚙️ Environment Configuration

You must create and configure `.env` files in both the root directory (for frontend build variables) and the `/backend` directory before starting the application.

### 1. Backend Environment Variables
Create `/backend/.env` (using `/backend/.env.example` as a template):
```ini
# Server Setup
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database Connections
MONGODB_URI=mongodb://localhost:27017/intellmeet  # Fallback to In-Memory DB happens if unavailable
REDIS_URL=redis://localhost:6379

# Cryptography Secrets
JWT_ACCESS_SECRET=your_super_secret_access_token_key_min_64_chars
JWT_REFRESH_SECRET=your_super_secret_refresh_token_key_min_64_chars
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

# File Storage Cloud provider
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# AI Processor
OPENAI_API_KEY=your_openai_api_key_sk_...

# Email Gateway (Gmail SMTP)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_16_char_app_password
EMAIL_FROM=IntellMeet <noreply@intellmeet.com>
```

---

## 🚦 Quick Start & Local Run

### Prerequisites
- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- [MongoDB](https://www.mongodb.com/) (Optional - falling back to In-Memory DB is automatic)
- [Redis](https://redis.io/) (Optional - caching features skip gracefully if not running)

---

### Step 1: Run the Backend
1. Open a new terminal window and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Initialize the environment variables:
   ```bash
   cp .env.example .env
   # Open .env and fill out configurations
   ```
4. Seed mock data (Optional, creates demo users, workspaces, and cards):
   ```bash
   npm run seed
   ```
5. Start the backend development server (hot reload enabled):
   ```bash
   npm run dev
   ```
   The backend server will launch at `http://localhost:5000`.

---

### Step 2: Run the Frontend
1. Open a second terminal window and navigate to the root workspace directory:
   ```bash
   # From root folder
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Vite will serve the frontend at `http://localhost:5173`. 
   
   *Note: Vite configures a reverse proxy automatically so that `/api/*` and `/socket.io/*` are redirected to the backend server at `http://localhost:5000`.*

---

## 🔗 Key API Endpoint Map

All endpoints are version-spaced and are also available at `/api/v1/*`.

| Resource | Base Route | Key Actions |
|---|---|---|
| **Auth** | `/api/auth` | Register (`/register`), Login (`/login`), Logout (`/logout`), Token Refresh (`/refresh-token`), Reset Password (`/forgot-password`) |
| **Users** | `/api/users` | Retrieve Profile (`/profile`), Update avatar (`/avatar`), User Search (`/search`), User statistics (`/stats`) |
| **Meetings** | `/api/meetings` | Create meeting, Join room, Recording handlers, Save AI Summaries (`/:id/summary`) |
| **Messages** | `/api/messages` | Load historical messages, post message, handle reactions |
| **Tasks** | `/api/tasks` | Get cards, create task card, update columns (Kanban swap), add comment, add attachment |
| **Teams** | `/api/teams` | Manage Workspace members, generate invitation key, configure access roles |
| **Notifications** | `/api/notifications` | Get alert lists, count unread alerts, mark read (`/read`) |
| **AI** | `/api/ai` | Request audio transcripts, auto-summarize transcripts, extract tasks |
| **Analytics** | `/api/analytics` | Fetch personal metrics, team work history, velocity charts |

---

## ⚡ WebRTC and WebSockets (Socket.io) Namespaces

The real-time components use three specialized Socket.io namespaces for efficiency:

1. **`/meeting`**: Handles peer connections, video toggle sync, mute states, chat broadcast during meeting, screen share broadcasts, and WebRTC SDP/ICE signaling.
2. **`/notifications`**: Pushes alerts (meeting invite, team invite, task assignment) immediately to users.
3. **`/presence`**: Monitors user connections to maintain real-time status indicators across the dashboard.

---

## 🐳 Docker Deployment

To launch the full stack environment in separate container pods:

### Dev Setup with Compose
```bash
# Run from root (or backend folder where docker-compose.yml is placed)
cd backend
docker-compose up -d
```

### Build & Run backend container standalone
```bash
docker build -t intellmeet-backend .
docker run -p 5000:5000 --env-file .env intellmeet-backend
```

---

## 🧪 Testing

The backend includes a fully config-mapped testing suite with **Jest**:
```bash
cd backend
npm test               # Runs all mock assertions and returns coverage
npm run test:watch     # Listens to modifications and re-runs test suites
```

---

## 👥 Seed Credentials (Demo Environment)

After running the seeder script (`npm run seed`), you can log in to the application with these presets:

| Workspace Role | Login Identifier | Password |
|---|---|---|
| **Admin** | `admin@intellmeet.com` | `Admin@123` |
| **Member A** | `alice@intellmeet.com` | `Alice@123` |
| **Member B** | `bob@intellmeet.com` | `Bob@1234` |

---

*IntellMeet v2.0 Industry Edition | Powered by Zidio Development | 2026*
