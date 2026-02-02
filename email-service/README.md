# Youngr Email Service

Daily email delivery service for Youngr subscribers. Sends personalized anti-aging tips at 12:30am GMT.

## Tech Stack

- **Next.js 16** - API routes + email preview
- **React Email** - Beautiful email templates
- **Resend Broadcast API** - Segment-based email delivery
- **Supabase** - User data & daily content storage

## Getting Started

### 1. Install dependencies

```bash
cd email-service
pnpm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in your values:
- `RESEND_API_KEY` - Get from [resend.com](https://resend.com)
- `RESEND_AUDIENCE_ID` - Your Resend audience ID
- `RESEND_SEGMENT_ID_GENERAL` - Segment ID for general subscribers
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_ANON_KEY` - Your Supabase anon key
- `CRON_SECRET` - Random string for cron authentication
- `NEXT_PUBLIC_APP_URL` - Your production URL (e.g., `https://youngr.com`)

### 3. Start development server

```bash
pnpm dev
# Runs on http://localhost:3001
```

### 4. Preview email templates

```bash
pnpm email
# Opens email preview at http://localhost:3002
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/cron/generate-content` | POST | Generates daily content (run at 12:00am GMT) |
| `/api/cron/send-emails` | POST | Sends daily broadcast to segment (run at 12:30am GMT) |
| `/api/send-welcome` | POST | Sends welcome email to new subscriber |

### Testing cron endpoints locally

```bash
# Generate content
curl -X POST http://localhost:3001/api/cron/generate-content \
  -H "Authorization: Bearer your-cron-secret"

# Send emails (dry run without RESEND_API_KEY)
curl -X POST http://localhost:3001/api/cron/send-emails \
  -H "Authorization: Bearer your-cron-secret"

# Send welcome email
curl -X POST http://localhost:3001/api/send-welcome \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "userName": "Sarah", "currentAge": 52, "perceivedAge": 45}'
```

## Deployment (Vercel)

```bash
vercel
```

The `vercel.json` file configures automatic cron jobs:
- **12:00am GMT**: Generate daily content
- **12:30am GMT**: Send daily emails

Set environment variables in Vercel dashboard:
- `RESEND_API_KEY`
- `RESEND_AUDIENCE_ID`
- `RESEND_SEGMENT_ID_GENERAL`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `CRON_SECRET`
- `NEXT_PUBLIC_APP_URL`

## Email Templates

### DailyEmail
Daily wellness email with:
- Article snippet + read more link
- Lunch recipe with ingredients
- Exercise of the day
- Skincare & supplement tips
- Brain teaser link
- "View Full Plan" CTA

### WelcomeEmail
Sent to new subscribers with:
- Personalized greeting
- Age stats (current vs potential)
- What to expect overview
- Quick start tips
- Dashboard link

## Project Structure

```
email-service/
├── emails/                    # React Email templates
│   ├── DailyEmail.tsx
│   └── WelcomeEmail.tsx
├── src/
│   ├── app/
│   │   └── api/
│   │       ├── cron/
│   │       │   ├── generate-content/route.ts
│   │       │   └── send-emails/route.ts
│   │       └── send-welcome/route.ts
│   └── lib/
│       ├── resend.ts          # Email sending helpers
│       └── supabase.ts        # Database queries
├── .env.example
├── package.json
├── vercel.json                # Cron configuration
└── README.md
```

## Development Notes

- Without `RESEND_API_KEY`, broadcasts run in dry-run mode (logged to console)
- Without `SUPABASE_URL`, endpoints use mock data for testing
- Email templates use Youngr brand colors (Coral: `#E8857A`, Cream: `#FFF8F5`)
- Daily emails use Resend Broadcast API with `{{{FIRST_NAME|there}}}` personalization
- Currently uses one segment (General), but supports multiple segments in the future
