# Frontend-Backend Integration Guide

## Overview

The frontend and backend are now fully connected via REST APIs. All API calls are centralized in `frontend/src/api/emailApi.ts`.

## API Integration Points

### 1. Email Scheduling
**Frontend File**: `frontend/src/pages/Compose.tsx`
**Backend Endpoint**: `POST /api/emails/schedule`

Flow:
1. User uploads email list (CSV/TXT)
2. Fills subject, body, schedule time
3. Sets delayBetween (seconds) and hourlyLimit
4. Clicks "Schedule Emails"
5. Frontend calls `scheduleEmails()` from `emailApi.ts`
6. Backend stores emails in DB and queues them in BullMQ
7. Worker processes emails at scheduled time
8. Emails sent via Ethereal SMTP

**Request Payload**:
```json
{
  "emails": ["email@example.com", "..."],
  "subject": "Email Subject",
  "body": "Email content",
  "startTime": "2026-01-21T15:00:00Z",
  "delayBetween": 2,
  "hourlyLimit": 100
}
```

### 2. Retrieve Scheduled Emails
**Frontend File**: `frontend/src/pages/ScheduledEmails.tsx`
**Backend Endpoint**: `GET /api/emails/scheduled`

Flow:
1. Component mounts
2. Calls `getScheduledEmails()` from `emailApi.ts`
3. Backend queries DB for emails with status="scheduled"
4. Returns array of scheduled email records
5. Frontend displays in table with formatting

**Response**:
```json
[
  {
    "id": 1,
    "email": "user@example.com",
    "subject": "Hello",
    "body": "Email content",
    "scheduledAt": "2026-01-21T15:00:00Z",
    "status": "scheduled",
    "delayBetween": 2,
    "hourlyLimit": 100,
    "createdAt": "2026-01-21T14:00:00Z"
  }
]
```

### 3. Retrieve Sent Emails
**Frontend File**: `frontend/src/pages/SentEmails.tsx`
**Backend Endpoint**: `GET /api/emails/sent`

Flow:
1. Component mounts
2. Calls `getSentEmails()` from `emailApi.ts`
3. Backend queries DB for emails with status="sent"
4. Returns array of sent email records
5. Frontend displays in table with date formatting

**Response**:
```json
[
  {
    "id": 1,
    "email": "user@example.com",
    "subject": "Hello",
    "body": "Email content",
    "status": "sent",
    "sentAt": "2026-01-21T15:02:00Z",
    "createdAt": "2026-01-21T14:00:00Z"
  }
]
```

## API Layer (`frontend/src/api/emailApi.ts`)

Centralized location for all API calls:

```typescript
// Schedule new emails
await scheduleEmails({
  emails: [...],
  subject: "...",
  body: "...",
  startTime: "...",
  delayBetween: 2,
  hourlyLimit: 100
});

// Get scheduled emails
const scheduled = await getScheduledEmails();

// Get sent emails
const sent = await getSentEmails();
```

## Backend Flow

### 1. Schedule Email Request
```
POST /api/emails/schedule
  ↓
emailController.scheduleEmail()
  ↓
For each email:
  - Create EmailSchedule record in DB
  - Add job to BullMQ queue with delay
  ↓
Return success response
```

### 2. Get Scheduled Emails
```
GET /api/emails/scheduled
  ↓
emailController.getScheduledEmails()
  ↓
Prisma query: EmailSchedule where status="scheduled"
  ↓
Return array of records
```

### 3. Get Sent Emails
```
GET /api/emails/sent
  ↓
emailController.getSentEmails()
  ↓
Prisma query: EmailSchedule where status="sent"
  ↓
Return array of records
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

## Error Handling

All API calls include error handling:

```typescript
try {
  const result = await getScheduledEmails();
  setData(result);
} catch (err) {
  setError("Failed to load scheduled emails");
}
```

Frontend displays:
- Loading states (text or spinner)
- Error messages with retry buttons
- Empty states when no data
- Success messages after actions

## Queue Persistence

### BullMQ Configuration
- Jobs stored in Redis
- Survives server restart
- Maintains job order
- Supports delayed jobs
- Automatic retry on failure

### Database Persistence
- All email records stored in PostgreSQL
- Status tracked: scheduled → sent/failed
- Full audit trail with timestamps
- Supports querying by date range

## Testing the Integration

### 1. Test Schedule Endpoint
```bash
curl -X POST http://localhost:4000/api/emails/schedule \
  -H "Content-Type: application/json" \
  -d '{
    "emails": ["test@example.com"],
    "subject": "Test",
    "body": "Test email",
    "startTime": "2026-01-21T16:00:00Z",
    "delayBetween": 2,
    "hourlyLimit": 100
  }'
```

### 2. Test Get Scheduled
```bash
curl http://localhost:4000/api/emails/scheduled
```

### 3. Test Get Sent
```bash
curl http://localhost:4000/api/emails/sent
```

### 4. End-to-End Test
1. Open frontend at http://localhost:3000
2. Login with Google
3. Go to Dashboard
4. Click "Compose New Email"
5. Upload test emails (emails.txt)
6. Fill in subject and body
7. Set future time (5 min from now)
8. Set delayBetween: 2, hourlyLimit: 100
9. Click "Schedule Emails"
10. Check Scheduled Emails page
11. Wait for scheduled time
12. Check Sent Emails page

## Performance Notes

### Rate Limiting
- Email delay prevents SMTP throttling
- Hourly limit prevents account suspension
- Both configurable per schedule

### Concurrency
- Multiple workers can process jobs
- Database locks prevent duplicate sends
- Redis ensures job atomicity

### Persistence
- Jobs survive restarts
- No data loss
- Automatic resume on restart

## Future Enhancements

1. **WebSocket Updates**: Real-time status updates
2. **Batch Operations**: Cancel/pause multiple emails
3. **Analytics**: Open rates, click rates
4. **Templates**: Reusable email templates
5. **Attachments**: Support for file attachments
6. **A/B Testing**: Multiple subject/body variations
7. **Segmentation**: Target specific audiences
