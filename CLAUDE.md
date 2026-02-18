# Youngr - Anti-Aging Wellness Platform

A hybrid application consisting of a daily email service and companion web app that provides daily tips to middle-aged or older women on how to age gracefully and look younger.

## Project Structure

```
youngr/
├── youngr-landing/     # Landing page + Onboarding + Stripe (Next.js) ✅
├── web-app/            # Companion web app (Next.js) - FUTURE
├── email-service/      # Email service with Resend - FUTURE
└── CLAUDE.md           # This file
```

## Current Build: Landing Page (`youngr-landing/`)

### Tech Stack
- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Payments**: Stripe (subscriptions with 7-day trial)
- **Package Manager**: pnpm

### Pages
| Route | Description |
|-------|-------------|
| `/` | Main landing page with hero, features, testimonials |
| `/onboarding` | Multi-step onboarding (email → age → goals → lifestyle → Stripe) |
| `/success` | Post-payment success page with dashboard link |
| `/login` | Email-only login with magic link |

### Development
```bash
cd youngr-landing
pnpm install
pnpm dev
# Visit http://localhost:3000
```

### Environment Variables
Copy `.env.example` to `.env.local` and fill in:
- `STRIPE_SECRET_KEY` - Your Stripe secret key
- `STRIPE_PRICE_ID` - Your subscription price ID
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key

### Stripe Setup
1. Create a product in Stripe Dashboard
2. Create a recurring price ($9.99/month recommended)
3. Copy the price ID to `STRIPE_PRICE_ID`
4. In development without Stripe keys, the checkout redirects to success page as demo

---

## Future Builds

### Web App (`web-app/`)

**Purpose**: Companion web app accessed via dashboard link in emails.

**Features to Build**:
- **Dashboard**: Perceived age display, progress graph, monthly check-ins, brain game
- **Daily Plan**: 2 tabs - Nutrition (3 meals), Exercise (4 exercises)
- **Streaks**: Daily checklist with streak counter
- **Knowledge Vault**: Paginated article archive

**Authentication**: Email-only (magic link via Supabase)

**Tech Stack Recommendation**:
- Next.js with App Router
- Supabase (database + auth)
- Recharts (for age progress graphs)

**Database Schema** (for Supabase — see `email-service/supabase/migrations/`):
```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT,
  current_age INTEGER,
  perceived_age INTEGER,
  potential_perceived_age INTEGER,
  subscription_status TEXT DEFAULT 'trial'
    CHECK (subscription_status IN ('trial', 'active', 'cancelled', 'expired')),
  segment TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Meals (referenced by daily_plans)
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  ingredients JSONB NOT NULL,
  benefit TEXT,
  meal_type TEXT NOT NULL CHECK (meal_type IN ('breakfast', 'lunch', 'dinner')),
  segment TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Exercises (linked to daily_plans via join table)
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  duration TEXT,
  category TEXT NOT NULL CHECK (category IN ('morning_stretch', 'core_strength', 'evening_relaxation', 'face_yoga')),
  segment TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Articles for Knowledge Vault
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  summary TEXT,
  content TEXT,
  segment TEXT DEFAULT 'General',
  published_at TIMESTAMPTZ DEFAULT NOW()
);

-- Daily plans (references meals, article by FK; exercises via join table)
CREATE TABLE daily_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL,
  segment TEXT DEFAULT 'General',
  breakfast_id UUID REFERENCES meals(id),
  lunch_id UUID REFERENCES meals(id),
  dinner_id UUID REFERENCES meals(id),
  article_id UUID REFERENCES articles(id),
  skincare_tip TEXT,
  supplement_tip TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (date, segment)
);

-- Join table: daily_plans <-> exercises
CREATE TABLE daily_plan_exercises (
  daily_plan_id UUID REFERENCES daily_plans(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id) ON DELETE CASCADE,
  sort_order INTEGER DEFAULT 0,
  PRIMARY KEY (daily_plan_id, exercise_id)
);

-- User streaks
CREATE TABLE user_streaks (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  current_streak INTEGER DEFAULT 0,
  checklist JSONB,
  last_completed_date DATE,
  PRIMARY KEY (user_id)
);

-- Perceived age history
CREATE TABLE perceived_age_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  perceived_age INTEGER,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Email Service (`email-service/`)

**Purpose**: Daily email delivery at 12:30am GMT with personalized content.

**Features to Build**:
- React Email templates matching brand style
- 12:00am GMT cron job: Generate daily content (articles, meals, exercises)
- 12:30am GMT cron job: Send personalized emails via Resend

**Email Template Sections**:
1. Eye-catching header with logo
2. "Today's Youngr Plan Snapshot"
3. Daily article (100 words) + Read More link
4. Lunch idea with ingredients
5. Exercise of the day
6. Skincare & supplement tip
7. Brain teaser/game link
8. "View Full Plan" CTA to web app

**Tech Stack Recommendation**:
- React Email for templates
- Resend for email delivery
- Supabase for user data
- Vercel Cron or GitHub Actions for scheduling

**Sample Email Template Structure**:
```tsx
import { Html, Head, Preview, Body, Container, Img, Heading, Text, Button, Section } from '@react-email/components';

export default function DailyEmail({ userName, article, lunch, exercise, skincareTip }) {
  return (
    <Html>
      <Head />
      <Preview>Your daily Youngr wellness plan is here! 🌸</Preview>
      <Body style={{ backgroundColor: '#FFF8F5' }}>
        <Container>
          <Img src="https://youngr.com/logo.png" alt="Youngr" />
          <Heading>Here's Today's Youngr Plan Snapshot</Heading>
          {/* Article section */}
          {/* Lunch section */}
          {/* Exercise section */}
          {/* Skincare tip */}
          <Button href="https://app.youngr.com/dashboard">
            View Your Full Plan
          </Button>
        </Container>
      </Body>
    </Html>
  );
}
```

---

## Design System

### Colors
| Variable | Hex | Usage |
|----------|-----|-------|
| Coral Primary | `#E8857A` | CTAs, accents, highlights |
| Coral Light | `#F5AFA7` | Hover states |
| Coral Dark | `#D66B5F` | Pressed states |
| Peach | `#FFE4DE` | Icon backgrounds, badges |
| Cream | `#FFF8F5` | Section backgrounds |
| Forest Green | `#4A7C59` | Success states, positive metrics |
| Gold | `#D4A574` | Tertiary accent |

### Typography
- **Font**: Inter (Google Fonts)
- **Sizes**: Large, accessible sizing for older demographic
- **Headings**: Bold (700), gray-900
- **Body**: Regular (400), gray-600

### Components
- Buttons: Rounded-full with gradient backgrounds
- Cards: White with subtle shadows, rounded-2xl
- Icons: Lucide React, 48x48 in colored containers

---

## Deployment

### Landing Page (Vercel)
```bash
cd youngr-landing
vercel
```

### Environment Variables for Production
Set in Vercel dashboard:
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_APP_URL`
