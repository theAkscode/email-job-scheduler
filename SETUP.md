# Email Job Scheduler - Complete Setup Guide

## Quick Start (1.5 Hours)

This guide will help you set up and run the complete Email Job Scheduler application.

### Prerequisites

- Node.js 16+
- PostgreSQL or MySQL database
- Docker (optional, for Redis & DB)
- Google OAuth credentials

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Setup

Create `.env.local`:
```bash
REACT_APP_API_URL=http://localhost:4000
```

### 3. Run Frontend

```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Environment Setup

Create `.env`:
```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/email_scheduler

# Redis
REDIS_URL=redis://localhost:6379

# Ethereal Email (get free account at https://ethereal.email)
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your_ethereal_email@ethereal.email
SMTP_PASSWORD=your_ethereal_password

# Server
PORT=4000
NODE_ENV=development
```

### 3. Database Setup

If using Docker:
```bash
docker-compose up -d
```

Or manually setup PostgreSQL and run migrations:
```bash
npx prisma migrate dev
```

### 4. Run Backend

```bash
npm start
```

Backend runs at: `http://localhost:4000`

---

## Frontend Features

### Pages

- **Login**: Google OAuth authentication
- **Dashboard**: View email statistics and quick actions
- **Compose**: Schedule bulk emails
  - Upload CSV/TXT with email addresses
  - Set subject and body
  - Configure schedule time, delay, and hourly limit
- **Scheduled**: View pending emails
- **Sent**: View delivered emails

### Key Components

- `Header.tsx`: Navigation and user info
- `PrivateRoute.tsx`: Route protection
- `api/emailApi.ts`: Centralized API calls
- `types/index.ts`: TypeScript interfaces

---

## Backend Features

### API Endpoints

#### Schedule Emails
```bash
POST /api/emails/schedule
Content-Type: application/json

{
  "emails": ["user1@example.com", "user2@example.com"],
  "subject": "Hello",
  "body": "Email content",
  "startTime": "2026-01-21T15:00:00",
  "delayBetween": 2,
  "hourlyLimit": 100
}
```

#### Get Scheduled
```bash
GET /api/emails/scheduled
```

#### Get Sent
```bash
GET /api/emails/sent
```

### Architecture

- **Express.js**: REST API server
- **Prisma**: Database ORM
- **BullMQ**: Job queue for scheduling
- **Redis**: Queue storage and persistence
- **Ethereal Email**: SMTP for email sending

---

## Integration Checklist

### Frontend ✓
- [x] React 19 + TypeScript setup
- [x] React Router for navigation
- [x] Google OAuth integration
- [x] Tailwind CSS styling
- [x] API utility layer (`emailApi.ts`)
- [x] Protected routes
- [x] Loading states and error handling
- [x] All pages implemented
- [x] Responsive design

### Backend ✓
- [x] Express server running
- [x] Routes configured
- [x] Controllers handling requests
- [x] Database schema with delayBetween & hourlyLimit
- [x] BullMQ queue setup
- [x] Email scheduling logic
- [x] API documentation

---

## Testing the Application

### 1. Start Services
```bash
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Frontend
cd frontend
npm start

# Terminal 3 (optional): Redis
redis-server
```

### 2. Test Flow

1. **Login**
   - Open http://localhost:3000
   - Click "Login with Google"
   - Authenticate with your Google account

2. **Create Emails List** (emails.csv or emails.txt)
   ```
   user1@example.com
   user2@example.com
   user3@example.com
   ```

3. **Compose and Schedule**
   - Click "Compose New Email"
   - Upload emails file
   - Enter subject and body
   - Set start time (future time)
   - Set delay between emails: 2 seconds
   - Set hourly limit: 100
   - Click "Schedule Emails"

4. **View Status**
   - Check "Scheduled Emails" - should show your emails
   - Wait for scheduled time
   - Check "Sent Emails" - should show completed emails

5. **Test Email Delivery**
   - Log in to your Ethereal account
   - View sent emails in the inbox

---

## Troubleshooting

### Frontend Issues

**Google Login Not Working**
- Verify Google Client ID in `frontend/src/index.tsx`
- Check Google Cloud Console for correct redirect URLs

**API Connection Fails**
- Ensure backend is running on port 4000
- Check `REACT_APP_API_URL` in `.env.local`
- Check browser console for CORS errors

### Backend Issues

**Database Connection**
- Verify `DATABASE_URL` in `.env`
- Ensure PostgreSQL is running
- Run `npx prisma migrate dev`

**Redis Connection**
- Ensure Redis is running on port 6379
- Verify `REDIS_URL` in `.env`

**Email Not Sending**
- Verify Ethereal credentials in `.env`
- Check email body contains valid HTML/text
- Review server logs for errors

---

## Performance Considerations

### Rate Limiting
- Default: 100 emails/hour
- Configurable per schedule

### Email Delay
- Set delay between emails to avoid SMTP throttling
- Recommended: 2-5 seconds minimum

### Database Persistence
- All jobs stored in PostgreSQL
- Survives server restarts
- Jobs resume at correct time after restart

### Queue Persistence
- BullMQ uses Redis for persistence
- Jobs not lost on restart
- Redis should be on persistent storage

---

## File Structure

```
email-job-scheduler/
├── frontend/
│   ├── src/
│   │   ├── pages/        (Login, Dashboard, Compose, Emails lists)
│   │   ├── components/   (Header, PrivateRoute)
│   │   ├── api/          (emailApi.ts - API layer)
│   │   ├── types/        (TypeScript definitions)
│   │   ├── App.tsx       (Main routing)
│   │   └── index.tsx     (Google OAuth setup)
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/  (emailController.ts)
│   │   ├── routes/       (emailRoutes.ts)
│   │   ├── queues/       (emailQueue.ts)
│   │   ├── workers/      (emailWorker.ts)
│   │   ├── config/       (db.ts, redis.ts)
│   │   ├── utils/        (emailSender.ts)
│   │   ├── app.ts
│   │   └── server.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── package.json
│
└── docker-compose.yml    (Optional: Redis + DB)
```

---

## Next Steps

1. **Deploy Frontend** → Vercel, Netlify
2. **Deploy Backend** → Heroku, Railway, AWS
3. **Add Email Templates** → HTML templates for emails
4. **Analytics** → Track open rates, click rates
5. **Webhook Support** → Real-time delivery updates

---

## Support

For issues or questions:
1. Check logs in terminal
2. Review `.env` configuration
3. Verify all services running
4. Check database migrations applied
5. Ensure ports not in use (3000, 4000, 6379, 5432)
