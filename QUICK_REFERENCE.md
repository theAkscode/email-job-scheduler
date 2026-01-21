# Quick Reference Guide

## File Structure at a Glance

```
frontend/                          backend/
├── src/                          ├── src/
│   ├── pages/                    │   ├── controllers/
│   │   ├── Login.tsx (25 lines)  │   │   └── emailController.ts
│   │   ├── Dashboard.tsx         │   ├── routes/
│   │   ├── Compose.tsx           │   │   └── emailRoutes.ts
│   │   ├── ScheduledEmails.tsx   │   ├── queues/
│   │   └── SentEmails.tsx        │   │   └── emailQueue.ts
│   ├── components/               │   ├── config/
│   │   ├── Header.tsx            │   │   ├── db.ts
│   │   └── PrivateRoute.tsx      │   │   └── redis.ts
│   ├── api/                      │   ├── app.ts
│   │   └── emailApi.ts           │   └── server.ts
│   ├── types/                    ├── prisma/
│   │   └── index.ts              │   ├── schema.prisma
│   ├── App.tsx                   │   └── migrations/
│   └── index.tsx                 └── .env.example
└── .env.local                    
```

## Starting the App

### Option 1: Sequential Start (Easiest)
```bash
# Terminal 1
cd backend && npm start

# Terminal 2
cd frontend && npm start

# Terminal 3 (if not using Docker)
redis-server
```

### Option 2: Docker
```bash
docker-compose up -d
cd backend && npm start
cd frontend && npm start
```

### Option 3: Concurrent (Root)
```bash
npm install:all
npm start
```

## Key Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/api/emails/schedule` | Schedule new emails |
| GET | `/api/emails/scheduled` | Get pending emails |
| GET | `/api/emails/sent` | Get sent emails |

## Frontend Routes

| Route | Component | Auth Required |
|-------|-----------|--------------|
| `/` | Login | No |
| `/dashboard` | Dashboard | Yes |
| `/compose` | Compose | Yes |
| `/scheduled` | ScheduledEmails | Yes |
| `/sent` | SentEmails | Yes |

## Important Files to Know

### Frontend
- **Compose.tsx**: Where users schedule emails (includes delayBetween, hourlyLimit)
- **emailApi.ts**: All API calls centralized here
- **PrivateRoute.tsx**: Guards authenticated routes
- **Header.tsx**: Navigation and user info

### Backend
- **emailController.ts**: Business logic for email operations
- **emailRoutes.ts**: API endpoint definitions
- **schema.prisma**: Database schema (updated with delayBetween, hourlyLimit)
- **emailQueue.ts**: BullMQ configuration

## Environment Setup

### Backend .env
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/email_scheduler
REDIS_URL=redis://localhost:6379
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your_email@ethereal.email
SMTP_PASSWORD=your_password
PORT=4000
```

### Frontend .env.local
```bash
REACT_APP_API_URL=http://localhost:4000
```

## API Request/Response Examples

### Schedule Emails
```bash
POST http://localhost:4000/api/emails/schedule
Content-Type: application/json

Request:
{
  "emails": ["user1@example.com", "user2@example.com"],
  "subject": "Hello Users",
  "body": "Welcome to our service",
  "startTime": "2026-01-21T15:00:00Z",
  "delayBetween": 2,
  "hourlyLimit": 100
}

Response:
{
  "message": "Emails scheduled successfully for 2 recipients"
}
```

### Get Scheduled Emails
```bash
GET http://localhost:4000/api/emails/scheduled

Response:
[
  {
    "id": 1,
    "email": "user1@example.com",
    "subject": "Hello Users",
    "scheduledAt": "2026-01-21T15:00:00Z",
    "status": "scheduled",
    "delayBetween": 2,
    "hourlyLimit": 100
  }
]
```

## Testing Workflow

1. **Open Frontend**: http://localhost:3000
2. **Login** with Google account
3. **Create Test File** (emails.txt):
   ```
   test1@ethereal.email
   test2@ethereal.email
   ```
4. **Compose Email**:
   - Upload emails.txt
   - Subject: "Test Email"
   - Body: "This is a test"
   - Start Time: 2 minutes from now
   - Delay: 2 seconds
   - Hourly Limit: 100
   - Click Schedule
5. **Check Status**: Go to Scheduled Emails page
6. **Wait**: For the scheduled time to pass
7. **Verify**: Check Sent Emails page

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| `Cannot connect to backend` | Verify backend running on :4000, check REACT_APP_API_URL |
| `Google login fails` | Check Google Client ID in index.tsx |
| `Database connection error` | Run `npx prisma migrate dev` |
| `Redis connection error` | Run `redis-server` or use Docker |
| `Port already in use` | Kill process: `lsof -ti:3000` or `fuser -k 4000/tcp` |

## Frontend State Management

All state is managed locally in components using React hooks:
- `useState` for component state
- `useEffect` for data fetching
- `useNavigate` for routing
- `useParams` for URL params (if needed)

No Redux or Context API used - keeps it simple!

## Backend Structure

```
Request → Route → Controller → Database/Queue
                     ↓
              Validation Logic
              Error Handling
              Response Format
```

## Key Features Implemented

✅ Google OAuth
✅ Protected Routes
✅ Email Scheduling with Delay & Limits
✅ Real-time Status Tracking
✅ Error Handling & Loading States
✅ Responsive Design
✅ BullMQ Job Queue
✅ PostgreSQL Persistence
✅ Redis Caching
✅ Database Migrations

## Performance Tips

- Use delay between emails to avoid SMTP throttling
- Set appropriate hourly limits for your email provider
- Database indexed on status and scheduledAt
- Redis caches job states
- Jobs persist across restarts

## Common Git Commands

```bash
# Initialize repository
git init
git add .
git commit -m "Initial commit: Email scheduler"

# Create branches
git checkout -b feature/email-templates
git checkout main

# Merge changes
git merge feature/email-templates

# Push to remote
git push origin main
```

## Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations applied
- [ ] Redis running and accessible
- [ ] Backend API tested manually
- [ ] Frontend can connect to backend
- [ ] Google OAuth credentials updated
- [ ] Error logging configured
- [ ] Security headers set
- [ ] HTTPS enabled (production)
- [ ] Database backups configured
- [ ] Monitoring set up
- [ ] Load balancer configured (if needed)

## Useful Commands

```bash
# Frontend
npm start              # Dev server
npm run build          # Production build
npm test               # Run tests

# Backend
npm start              # Dev server (with hot reload)
npm run dev            # Alternative dev command
npm run build          # Production build

# Database
npx prisma studio     # Visual DB explorer
npx prisma migrate dev # Apply migrations
npx prisma db push     # Sync schema

# Docker
docker-compose up -d   # Start services
docker-compose down    # Stop services
docker-compose logs    # View logs
```

## File Sizes (Approximate)

| File | Lines | Purpose |
|------|-------|---------|
| Compose.tsx | 196 | Email composition form |
| Dashboard.tsx | 120 | Main dashboard |
| ScheduledEmails.tsx | 132 | View scheduled emails |
| SentEmails.tsx | 132 | View sent emails |
| emailController.ts | 93 | Backend logic |
| emailApi.ts | 25 | API layer |
| Header.tsx | 40 | Navigation |

---

**Everything is ready to go! Happy scheduling! 🚀**
