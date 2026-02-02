# Youngr Landing Page

Anti-aging wellness platform landing page with onboarding flow and Stripe checkout integration.

## Project Overview

**Target Audience**: Middle-aged to older women (40-70+) who want to age gracefully

**Value Proposition**: Daily personalized tips on nutrition, skincare, exercises, and brain health delivered via email

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **Typography**: Playfair Display (headings) + Lato (body)
- **Icons**: Lucide React
- **Payments**: Stripe (subscriptions with trial on yearly)
- **Email/Contacts**: Resend
- **Package Manager**: pnpm

## Development

```bash
cd /Users/brandon/Coding/youngr/youngr-landing
pnpm install
pnpm dev
# Visit http://localhost:3000
```

## Environment Variables

Copy `.env.example` to `.env` and fill in:
- `STRIPE_SECRET_KEY` - Your Stripe secret key
- `STRIPE_PRICE_ID_MONTHLY` - Monthly subscription price ID ($9.99/month, no trial)
- `STRIPE_PRICE_ID_YEARLY` - Yearly subscription price ID ($84.99/year, 3-day trial)
- `STRIPE_WEBHOOK_SECRET` - Your Stripe webhook signing secret
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Your Stripe publishable key
- `NEXT_PUBLIC_APP_URL` - Your app URL (for production)
- `RESEND_API_KEY` - Resend API key for email/contacts management
- `RESEND_SEGMENT_ID_GENERAL` - Resend segment ID for general subscribers

## Pages

| Route | Description |
|-------|-------------|
| `/` | Main landing page with hero, features, testimonials |
| `/onboarding` | Multi-step onboarding (email → age → goals → lifestyle → Stripe) |
| `/success` | Post-payment success page with dashboard link |
| `/login` | Email-only login with magic link |

---

## Design System

### Color Palette

| Variable | Hex | Usage |
|----------|-----|-------|
| Coral Primary | `#E8857A` | CTAs, accents, highlights |
| Coral Light | `#F5AFA7` | Hover states |
| Coral Dark | `#D66B5F` | Pressed states |
| Coral Deep | `#C7564A` | Emphasis |
| Peach | `#FFE4DE` | Icon backgrounds, badges |
| Peach Light | `#FFF0EB` | Soft highlights |
| Cream | `#FFF8F5` | Section backgrounds |
| Forest Green | `#4A7C59` | Success states, positive metrics |
| Gold | `#D4A574` | Tertiary accent |

### Typography

**Headings (h1-h6)**: Playfair Display
- Font family: `var(--font-playfair)`
- Weight: 600 (semibold)
- Line height: 1.2
- Letter spacing: -0.02em

**Body**: Lato
- Font family: `var(--font-lato)`
- Weight: 400 (regular), 300 (light), 700 (bold)
- Line height: 1.7
- Letter spacing: 0.01em

### Component Styles

**Buttons (`.btn-primary`)**
- Gradient background: `linear-gradient(135deg, #E8857A 0%, #D66B5F 100%)`
- Rounded-full corners
- Shadow: `0 4px 20px rgba(232, 133, 122, 0.25)`
- Hover: Lift + shimmer animation

**Secondary Button (`.btn-secondary`)**
- Transparent background
- 2px coral border
- Hover: Coral fill

**Feature Cards (`.feature-card`)**
- White background
- Rounded-2xl (20px)
- Subtle shadow with hover lift
- Coral top-border reveal on hover
- Padding: 32px

**Icon Containers**
- Size: 56x56px
- Rounded-2xl (16px)
- Gradient backgrounds
- Shadow: `0 4px 12px` with 15% opacity

---

## Landing Page Sections

### 1. Navigation
- Fixed header with scroll-triggered shadow
- Logo with scale hover effect
- Nav links with underline animation
- CTA button: "Start Free"

### 2. Hero Section
- **Background**: Animated gradient (cream → peach → white)
- **Headline**: "Feel Younger, Look Radiant, Live Vibrantly" with italic accents
- **Badge**: Pulsing "Start feeling younger today" with ping animation
- **CTA Buttons**: Primary + Secondary
- **Trust Indicators**: Evidence-based + Daily emails with icons
- **Image**: Hero photo with gradient glow overlay
- **Floating Card**: "10,000+ Happy Members" stat

### 3. How It Works (4 Steps)
- Step numbers as decorative watermarks (01, 02, 03, 04)
- Icon + title + description per card
- Grid: 4 columns on desktop, 2 on tablet, 1 on mobile

### 4. Everything You Need (6 Features)
- Feature cards with horizontal layout
- Icon on left, content on right
- Grid: 3 columns

### 5. Testimonials
- **Background**: Rich coral gradient with diagonal light overlays
- Semi-transparent white cards with backdrop blur
- Star rating with glow effect
- Before/After age badges

### 6. Final CTA
- Heart icon in gradient container
- Checklist with colored checkmark circles
- Primary CTA button

### 7. Footer
- Logo + description
- Product links + Company links
- Copyright + legal links

---

## Animation System

### Keyframes

**`fadeInUp`**: Opacity 0 → 1, translateY 30px → 0
- Duration: 0.8s
- Easing: ease-out

**`gradientShift`**: Background position animation
- Duration: 15s
- Used on hero gradient

**`shimmer`**: Horizontal gradient sweep
- Duration: 2s
- Used on progress bars

### Animation Utilities

- `.animate-fade-in-up` - Base fade in up
- `.animate-delay-100` through `.animate-delay-500` - Stagger delays

### Micro-interactions

- Buttons: Shimmer sweep on hover + lift
- Cards: Top border reveal + lift
- Nav links: Underline expansion
- Logo: Scale on hover
- Icons: Subtle border glow on card hover

---

## File Structure

```
src/
├── app/
│   ├── page.tsx          # Landing page (main)
│   ├── layout.tsx        # Root layout with fonts
│   ├── globals.css       # Global styles + animations
│   ├── onboarding/
│   │   └── page.tsx      # Multi-step onboarding
│   ├── success/
│   │   └── page.tsx      # Post-payment success
│   ├── login/
│   │   └── page.tsx      # Login page
│   └── api/
│       ├── checkout/
│       │   ├── route.ts      # Stripe checkout endpoint
│       │   └── verify/
│       │       └── route.ts  # Checkout session verification
│       └── webhook/
│           └── route.ts      # Stripe webhook handler
├── components/
│   ├── landing/          # Landing page components
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Features.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FinalCTA.tsx
│   │   └── Footer.tsx
│   ├── onboarding/       # Onboarding flow components
│   │   ├── Header.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── EmailStep.tsx
│   │   ├── AgeStep.tsx
│   │   ├── GoalsStep.tsx
│   │   ├── LifestyleStep.tsx
│   │   ├── SubscriptionStep.tsx
│   │   ├── CompleteStep.tsx
│   │   └── types.ts      # Shared types & options
│   ├── BeforeAfterSlider.tsx
│   └── UniversityMarquee.tsx

public/
├── logo.png              # Youngr logo
├── hero-woman.jpg        # Hero image
└── (other assets)
```

---

## Stripe Integration

### API Version
- Current: `2025-01-27.acacia`

### Checkout Flow
1. User completes onboarding (email, age, goals, lifestyle)
2. POST to `/api/checkout` with user data
3. Creates Stripe checkout session:
   - Monthly: $9.99/month (no trial)
   - Yearly: 3-day trial, then $84.99/year
4. Redirects to Stripe checkout
5. Success redirects to `/success?session_id={CHECKOUT_SESSION_ID}`
6. Cancel redirects back to `/onboarding`

### Session Verification
- GET `/api/checkout/verify?session_id={id}` verifies checkout session
- Returns session details including customer info, subscription ID, and metadata

### Webhook Handler (`/api/webhook`)

Handles Stripe webhook events with signature verification. Events processed:

| Event Type | Handler | Description |
|------------|---------|-------------|
| `checkout.session.completed` | `handleCheckoutCompleted` | Adds contact to Resend segment, logs user data |
| `customer.subscription.created` | `handleSubscriptionCreated` | Logs new subscription |
| `customer.subscription.updated` | `handleSubscriptionUpdated` | Logs subscription changes, cancellations |
| `customer.subscription.deleted` | `handleSubscriptionDeleted` | Removes contact from Resend |
| `invoice.paid` | `handleInvoicePaid` | Logs successful recurring payment |
| `invoice.payment_failed` | `handleInvoicePaymentFailed` | Logs payment failure for dunning |
| `payment_intent.succeeded` | `handlePaymentSucceeded` | Logs payment success |
| `payment_intent.payment_failed` | `handlePaymentFailed` | Logs payment failure |

#### Resend Integration
- **Add Contact**: Adds customer email to `RESEND_SEGMENT_ID_GENERAL` segment on checkout
- **Remove Contact**: Unsubscribes customer when subscription is cancelled
- Uses `firstName` from customer details for personalization

### Metadata Stored
- `email` - Customer email
- `currentAge` - User's current age
- `perceivedAge` - Calculated perceived age
- `goals` - JSON array of selected goals
- `skinConcerns` - JSON array of skin concerns
- `activityLevel` - Activity level selection
- `dietPreference` - Diet preference
- `billingInterval` - "monthly" or "yearly"

---

## Onboarding Data

### Onboarding Steps
1. **Email** - Email address input
2. **Age** - Current age slider (calculates perceived age)
3. **Goals** - Multi-select goals (options below)
4. **Lifestyle** - Skin concerns + activity level + diet preference
5. **Subscription** - Monthly or yearly plan selection
6. **Complete** - Redirects to Stripe checkout

### Goal Options
- "Look 5-10 years younger"
- "Have more energy"
- "Improve skin quality"
- "Build healthy habits"
- "Sharpen my mind"
- "Feel more confident"

### Skin Concern Options
- "Fine lines & wrinkles"
- "Age spots"
- "Dullness"
- "Dryness"
- "Sagging skin"
- "Uneven tone"

### Activity Levels
- `sedentary` - Little to no exercise
- `light` - Lightly Active (1-3 days/week)
- `moderate` - Moderately Active (3-5 days/week)
- `active` - Very Active (6-7 days/week)

### Diet Preferences
- `none` - No restrictions
- `vegetarian`
- `vegan`
- `gluten-free`
- `dairy-free`
- `pescatarian`

---

## Recent Redesign (January 2026)

### Changes Made

**Typography Upgrade**
- Switched from Inter to Playfair Display (headings) + Lato (body)
- Creates sophisticated, editorial magazine aesthetic

**Visual Enhancements**
- Hero section with animated gradient background
- Pulsing notification badge
- Hero image with gradient glow overlay
- Floating stat card with shadow
- Decorative circle elements

**Navigation**
- Scroll-triggered shadow effect
- Hover animations with underline expansion
- Logo scale effect

**Cards**
- Gradient top-border reveal on hover
- Larger icon containers with gradient backgrounds
- Enhanced shadow animations
- Decorative step numbers

**Testimonials**
- Rich coral gradient with diagonal light overlays
- Semi-transparent cards with backdrop blur
- Enhanced star styling with glow effect

**Final CTA**
- Heart icon in gradient container
- Checkmarks in colored circles
- Soft ambient glow

**Animations**
- Smooth fade-in-up with staggered delays
- Button shimmer effect on hover
- Card lift effects
- Cubic-bezier easing

### Design Philosophy
- **Warm Luxury + Organic Vitality**: Editorial magazine meets spa wellness
- Sophisticated but approachable
- Target demographic prefers light mode (dark mode disabled)
- Large, accessible text sizing
- Generous whitespace
- Subtle, elegant animations

---

## Deployment

### Vercel
```bash
cd /Users/brandon/Coding/youngr/youngr-landing
vercel
```

### Environment Variables for Production
Set in Vercel dashboard:
- `STRIPE_SECRET_KEY`
- `STRIPE_PRICE_ID_MONTHLY`
- `STRIPE_PRICE_ID_YEARLY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_APP_URL`
- `RESEND_API_KEY`
- `RESEND_SEGMENT_ID_GENERAL`

---

## Future Builds

### Web App (`../web-app/`)
Companion web app accessed via dashboard link in emails.
Features: Dashboard, Daily Plan, Streaks, Knowledge Vault

### Email Service (`../email-service/`)
Daily email delivery at 12:30am GMT with personalized content.
Uses React Email + Resend + Supabase

See parent directory CLAUDE.md for full future build specifications.
