# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Youngr Email Service

Daily email delivery service for Youngr subscribers. Uses Next.js API routes, React Email templates, Resend Broadcast API, and Supabase for data storage.

## Commands

```bash
# Development
pnpm install          # Install dependencies
pnpm dev             # Start dev server on port 3001
pnpm build           # Build for production
pnpm start           # Start production server
pnpm lint            # Run ESLint

# Email template preview
pnpm email           # Preview email templates at http://localhost:3002
```

## Environment Variables

Required for full functionality:
- `RESEND_API_KEY` - Resend API key (without this, runs in dry-run mode)
- `RESEND_AUDIENCE_ID` - Resend audience UUID for broadcasts
- `RESEND_SEGMENT_ID_GENERAL` - Segment ID for general subscribers
- `SUPABASE_URL` - Supabase project URL (without this, uses mock data)
- `SUPABASE_ANON_KEY` - Supabase anon key
- `CRON_SECRET` - Secret for cron endpoint authentication (sent as `Authorization: Bearer <secret>`)
- `NEXT_PUBLIC_APP_URL` - Production base URL for links in emails

## Architecture

### Overview

This is a **Next.js 16 application** that serves as the email delivery backend. The architecture consists of:

1. **React Email templates** in `emails/` - Daily and Welcome email templates
2. **API routes** in `src/app/api/` - Cron jobs and webhook endpoints
3. **Libraries** in `src/lib/` - Supabase client, Resend helpers, and TypeScript types

### Cron Jobs (Vercel Cron)

Two cron jobs are configured in `vercel.json`:
- **12:00 AM GMT**: `/api/cron/generate-content` - Creates daily content in Supabase
- **12:30 AM GMT**: `/api/cron/send-emails` - Sends daily broadcast via Resend

Both endpoints require `Authorization: Bearer CRON_SECRET` header.

### Content Deduplication

Before generating new content, the `generate-content` cron job queries the last 7 days of articles, meals, exercises, skincare tips, and supplement tips from Supabase via `getRecentContentHistory()`. This history is injected into each AI prompt as an exclusion list (e.g., "Do NOT write about these recent topics: ...") to prevent repetitive content across consecutive days.

### Email Delivery

**Daily emails** use the Resend **Broadcast API** for efficient segment-based sending:
- Templates use `{{{FIRST_NAME|there}}}` for Resend-side personalization
- Currently supports one segment (General), but architecture supports multiple segments
- `sendDailyBroadcast()` in `src/lib/resend.ts` handles broadcast creation and sending

**Welcome emails** use individual Resend emails (not broadcast):
- Called via `/api/send-welcome` webhook from landing page
- `sendWelcomeEmail()` in `src/lib/resend.ts` handles individual sending

### Database Types (src/lib/supabase.ts)

TypeScript types mirror the Supabase schema:
- `User` - users table with subscription_status, ages, segment
- `Meal` - meals table with name, ingredients, benefit, meal_type, segment
- `Exercise` - exercises table with name, description, duration, category, segment
- `Article` - articles table with title, summary, content, segment
- `DailyPlan` - daily_plans table with meal/article FKs, skincare/supplement tips
- `DailyPlanWithContent` - DailyPlan with resolved meal, exercise, and article objects

Key functions:
- `getActiveSubscribers()` - Get users with trial/active status
- `getTodaysDailyPlan(segment?)` - Get content for today's date with resolved references
- `saveDailyPlan()` - Upsert daily plan by date+segment
- `saveMeal()` / `saveExercise()` / `saveArticle()` - Save content records
- `linkExercisesToDailyPlan()` - Link exercises to a daily plan via join table
- `getUserByEmail()` - Fetch individual user

### Dry Run Mode

The service gracefully degrades without external services:
- Without `RESEND_API_KEY`: Logs to console instead of sending
- Without `SUPABASE_URL`: Uses mock data from `getMockSubscribers()` and `getMockDailyPlan()`

This enables local development without real credentials.

## Project Structure

```
email-service/
├── emails/                    # React Email templates
│   ├── DailyEmail.tsx        # Daily wellness email template
│   └── WelcomeEmail.tsx      # Welcome email for new subscribers
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── cron/
│   │   │   │   ├── generate-content/route.ts  # Creates daily content
│   │   │   │   └── send-emails/route.ts       # Sends daily broadcast
│   │   │   └── send-welcome/route.ts          # Welcome email webhook
│   │   └── page.tsx         # Basic landing page
│   └── lib/
│       ├── resend.ts        # Email sending helpers (broadcast + individual)
│       └── supabase.ts      # Database client, types, queries
├── vercel.json              # Cron job configuration
├── postcss.config.mjs       # Tailwind CSS config for email templates
└── .env.example             # Environment variable template
```

## Design System

Email templates use Youngr brand colors:
- Coral Primary: `#E8857A` (CTAs, highlights)
- Coral Light: `#F5AFA7` (hover states)
- Coral Dark: `#D66B5F` (pressed states)
- Peach: `#FFE4DE` (icon backgrounds)
- Cream: `#FFF8F5` (section backgrounds)
- Forest Green: `#4A7C59` (success states)
- Gold: `#D4A574` (tertiary accent)

## Deployment

Deployed to Vercel. Cron jobs are automatically configured via `vercel.json`. Set environment variables in Vercel dashboard.
