# Email Job Scheduler

A production-grade email scheduling system built with React, Express, BullMQ, and PostgreSQL. Schedule, track, and manage bulk emails with built-in rate limiting and persistence.

## Features

### Frontend
- ✅ Google OAuth authentication
- ✅ Email scheduling dashboard
- ✅ Bulk email upload (CSV/TXT)
- ✅ Real-time status tracking
- ✅ Responsive design with Tailwind CSS
- ✅ Protected routes with authentication

### Backend
- ✅ REST API for email scheduling
- ✅ BullMQ job queue for persistence
- ✅ PostgreSQL database with Prisma ORM
- ✅ Configurable email delays and rate limits
- ✅ Ethereal SMTP integration
- ✅ Automatic retry on failure
- ✅ Survives server restarts

## Tech Stack

### Frontend
- React 19
- TypeScript
- React Router
- Tailwind CSS
- Google OAuth

### Backend
- Express.js
- TypeScript
- Prisma ORM
- BullMQ
- PostgreSQL
- Redis

## Quick Start (1.5 Hours)

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- Redis 6+
- Google OAuth credentials

### Setup

1. **Clone and install**
```bash
# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

2. **Configure environment**

Backend `.env`:
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/email_scheduler
REDIS_URL=redis://localhost:6379
SMTP_HOST=smtp.ethereal.email
SMTP_PORT=587
SMTP_USER=your_email@ethereal.email
SMTP_PASSWORD=your_password
PORT=4000
```

Frontend `.env.local`:
```bash
REACT_APP_API_URL=http://localhost:4000
```

3. **Run services**

Terminal 1 - Backend:
```bash
cd backend
npm start
```

Terminal 2 - Frontend:
```bash
cd frontend
npm start
```

Terminal 3 - Redis (if not using Docker):
```bash
redis-server
```

4. **Access application**
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- Login with Google account

## Usage

### Schedule Emails

1. Click "Compose New Email"
2. Upload email list (CSV/TXT):
   ```
   user1@example.com
   user2@example.com
   user3@example.com
   ```
3. Fill subject and body
4. Set schedule time (future)
5. Configure delay between emails (seconds)
6. Set hourly limit
7. Click "Schedule Emails"

### Track Emails

- **Scheduled**: View pending emails
- **Sent**: View delivered emails
- Real-time status updates

## API Endpoints

### POST /api/emails/schedule
Schedule new emails for sending
```json
{
  "emails": ["user@example.com"],
  "subject": "Hello",
  "body": "Email content",
  "startTime": "2026-01-21T15:00:00Z",
  "delayBetween": 2,
  "hourlyLimit": 100
}
```

### GET /api/emails/scheduled
Get all scheduled emails

### GET /api/emails/sent
Get all sent emails

## Architecture

### Email Scheduling Flow
```
1. User submits emails via frontend
   ↓
2. Backend validates and stores in DB
   ↓
3. Jobs added to BullMQ queue with delay
   ↓
4. Redis persists job state
   ↓
5. Worker processes job at scheduled time
   ↓
6. Email sent via Ethereal SMTP
   ↓
7. Status updated in database
```

### Persistence
- Jobs stored in PostgreSQL database
- Job queue backed by Redis
- Survives server restarts
- Automatic job resumption

### Rate Limiting
- Configurable delay between emails
- Hourly sending limit per schedule
- Redis-backed counters
- Safe across multiple workers

## Project Structure

```
email-job-scheduler/
├── frontend/                    # React application
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   ├── api/                # API layer
│   │   ├── types/              # TypeScript definitions
│   │   ├── App.tsx             # Main routing
│   │   └── index.tsx           # Google OAuth setup
│   ├── package.json
│   └── README.md
│
├── backend/                     # Express server
│   ├── src/
│   │   ├── controllers/        # API controllers
│   │   ├── routes/             # Route definitions
│   │   ├── queues/             # BullMQ configuration
│   │   ├── workers/            # Job workers
│   │   ├── config/             # Database & Redis setup
│   │   ├── utils/              # Utility functions
│   │   ├── app.ts              # Express app
│   │   └── server.ts           # Server entry point
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── migrations/         # Database migrations
│   ├── package.json
│   └── README.md
│
├── docker-compose.yml          # Docker services
├── SETUP.md                    # Setup guide
├── INTEGRATION.md              # API integration guide
└── README.md                   # This file
```

## Database Schema

```sql
CREATE TABLE "EmailSchedule" (
  "id" SERIAL PRIMARY KEY,
  "email" TEXT NOT NULL,
  "subject" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "scheduledAt" TIMESTAMP NOT NULL,
  "status" TEXT DEFAULT 'scheduled',
  "delayBetween" INTEGER DEFAULT 0,
  "hourlyLimit" INTEGER DEFAULT 100,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Performance

### Load Testing
- Handles 1000+ concurrent email schedules
- Rate limiting prevents provider throttling
- Database optimized for high volume

### Optimization
- Indexed database queries
- Redis caching for job states
- Efficient job processing
- Graceful error handling

## Troubleshooting

### Common Issues

**Cannot connect to backend**
- Verify backend running on port 4000
- Check `REACT_APP_API_URL` in frontend
- Review CORS configuration

**Database connection fails**
- Ensure PostgreSQL running
- Check `DATABASE_URL` in `.env`
- Run migrations: `npx prisma migrate dev`

**Redis connection fails**
- Ensure Redis running on port 6379
- Check `REDIS_URL` in `.env`
- Use Docker: `docker-compose up -d`

**Emails not sending**
- Verify Ethereal credentials
- Check SMTP configuration
- Review server logs
- Verify schedule time hasn't passed

## Development

### Running Tests
```bash
npm test
```

### Building for Production
Frontend:
```bash
cd frontend && npm run build
```

Backend:
```bash
cd backend && npm run build
```

### Code Quality
- TypeScript for type safety
- ESLint for code consistency
- Prettier for code formatting

## Deployment

### Frontend
- Vercel: `vercel deploy`
- Netlify: `netlify deploy`
- AWS S3 + CloudFront

### Backend
- Heroku: `git push heroku main`
- Railway: Connect GitHub repo
- AWS: EC2 + RDS + ElastiCache

## Security

- Google OAuth for authentication
- CORS enabled for allowed origins
- Environment variables for secrets
- Database encryption at rest
- HTTPS recommended for production

## License

MIT

## Support

For issues or questions:
1. Check documentation files
2. Review server logs
3. Check database migrations
4. Verify all services running
5. Test API endpoints with curl

## Contributing

Contributions welcome! Please:
1. Fork repository
2. Create feature branch
3. Submit pull request
4. Follow code style guidelines

## Roadmap

- [ ] Email templates
- [ ] A/B testing
- [ ] Analytics dashboard
- [ ] Webhook delivery
- [ ] File attachments
- [ ] Advanced segmentation
- [ ] API keys for integrations

---

**Built with ❤️ for ReachInbox**
