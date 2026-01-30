# TechNewPk — Project Plan

> A digital newspaper for Pakistan's tech community. Hackathons, events, scholarships, grants, conferences, and courses — all in one place.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Goals & Success Metrics](#2-goals--success-metrics)
3. [Target Audience](#3-target-audience)
4. [Content Strategy](#4-content-strategy)
5. [Information Architecture](#5-information-architecture)
6. [Technical Architecture](#6-technical-architecture)
7. [Sanity CMS Schema Design](#7-sanity-cms-schema-design)
8. [Design System](#8-design-system)
9. [Page-by-Page Breakdown](#9-page-by-page-breakdown)
10. [Component Library](#10-component-library)
11. [Email & Newsletter System](#11-email--newsletter-system)
12. [SEO Strategy](#12-seo-strategy)
13. [Development Phases](#13-development-phases)
14. [Deployment & Infrastructure](#14-deployment--infrastructure)
15. [Future Roadmap (v2, v3)](#15-future-roadmap-v2-v3)
16. [Risks & Mitigations](#16-risks--mitigations)

---

## 1. Project Overview

### 1.1 Problem Statement

Pakistan's tech community lacks a centralized, reliable source for opportunities. Information about hackathons, scholarships, events, and grants is scattered across:
- LinkedIn posts (buried in feeds)
- WhatsApp groups (chaotic, no search)
- Discord servers (fragmented by community)
- University notice boards (institution-specific)
- Individual organization websites (requires knowing where to look)

Students and early-career professionals miss opportunities simply because they didn't hear about them in time.

### 1.2 Solution

TechNewPk is a curated digital newspaper that aggregates and presents tech opportunities in a clean, scannable format. It serves as the single source of truth for:
- Hackathons (local and international)
- Tech events and meetups
- Scholarships
- Grants and funding
- Conferences
- Online courses and certifications

### 1.3 Core Principles

| Principle | Implementation |
|-----------|----------------|
| **Clarity** | No clutter. Every element earns its place. |
| **Speed** | Fast load times. No unnecessary JavaScript. |
| **Trust** | Verified opportunities only. Clear deadlines. |
| **Accessibility** | Works on slow connections and old devices. |
| **Consistency** | Regular updates. Reliable schedule. |

### 1.4 Name & Branding

- **Name**: TechNewPk
- **Tagline**: "Pakistan's Tech Opportunities, Daily"
- **Tone**: Professional, trustworthy, minimal
- **Visual Identity**: Editorial/newspaper aesthetic

---

## 2. Goals & Success Metrics

### 2.1 Primary Goals

| Goal | Description |
|------|-------------|
| **Awareness** | Become the go-to source for tech opportunities in Pakistan |
| **Utility** | Help users discover and apply to relevant opportunities |
| **Community** | Build an engaged subscriber base |

### 2.2 Success Metrics (6-month targets)

| Metric | Target |
|--------|--------|
| Monthly Active Users | 5,000 |
| Email Subscribers | 1,000 |
| Opportunities Listed | 200+ |
| Newsletter Open Rate | 40%+ |
| Average Session Duration | 2+ minutes |
| Return Visitor Rate | 30%+ |

### 2.3 Qualitative Goals

- Users trust the information is accurate and timely
- Users check TechNewPk before searching elsewhere
- Word-of-mouth growth within university communities

---

## 3. Target Audience

### 3.1 Primary Audience: University Students

**Demographics**
- Age: 18-24
- Location: Major Pakistani cities (Lahore, Karachi, Islamabad, Peshawar, Faisalabad)
- Education: Undergraduate and graduate students in CS, IT, Engineering, Business
- Tech Comfort: High (smartphone-first, familiar with apps)

**Needs**
- Hackathons to build portfolio and network
- Scholarships for further education
- Events to learn and connect
- Internship-adjacent opportunities (grants, fellowships)

**Pain Points**
- Information overload on social media
- Missing deadlines due to late discovery
- Difficulty assessing opportunity legitimacy
- Limited awareness of international opportunities

**Behavior**
- Check phone frequently throughout the day
- Prefer quick, scannable content
- Share opportunities with friends via WhatsApp
- Likely to subscribe if value is clear

### 3.2 Secondary Audience: Early-Career Professionals

**Demographics**
- Age: 22-30
- 0-5 years of work experience
- Working in tech or adjacent fields

**Needs**
- Conferences for professional development
- Grants for side projects or startups
- Certifications to upskill
- Speaking or participation opportunities

### 3.3 User Personas

**Persona 1: Ayesha — The Ambitious Student**
- 21, CS student at FAST Lahore
- Wants to participate in hackathons to build her portfolio
- Currently relies on Instagram and LinkedIn but misses announcements
- Would subscribe to a weekly digest immediately

**Persona 2: Hamza — The Aspiring Founder**
- 24, recent graduate working at a startup
- Looking for grants and funding for his side project
- Wants to attend conferences but doesn't know which ones exist
- Would check the site weekly for new opportunities

**Persona 3: Fatima — The Career Switcher**
- 26, working in a non-tech role
- Wants certifications and courses to transition into tech
- Needs clear, trustworthy recommendations
- Would appreciate curated "best of" content

---

## 4. Content Strategy

### 4.1 Content Categories

| Category | Description | Update Frequency |
|----------|-------------|------------------|
| **Hackathons** | Coding competitions, buildathons, game jams | As announced |
| **Events & Meetups** | Tech talks, workshops, networking events | Weekly |
| **Scholarships** | Educational funding for Pakistani students | As announced |
| **Grants & Funding** | Project grants, startup funding, fellowships | As announced |
| **Conferences** | Tech conferences (local and international) | Monthly |
| **Courses & Certifications** | Free/discounted learning opportunities | Weekly |

### 4.2 Content Sources

**Local Sources**
- University announcement pages (LUMS, NUST, FAST, IBA, GIKI, etc.)
- Pakistani tech community Discord servers
- Local tech company event pages
- HEC announcements
- Pakistan Software Houses Association (P@SHA)
- Ignite (National Technology Fund)

**International Sources (Pakistan-eligible)**
- MLH (Major League Hacking)
- Devpost
- Google Developer programs
- Microsoft Imagine Cup
- AWS, GitHub, Meta developer programs
- Fulbright, Chevening, DAAD scholarship pages
- Y Combinator, Techstars announcements

### 4.3 Content Quality Standards

Each opportunity must include:
- [ ] Verified source link
- [ ] Clear deadline (or "Rolling" / "Ongoing")
- [ ] Eligibility requirements
- [ ] Location/format (in-person, online, hybrid)
- [ ] Brief, accurate description

**Rejection Criteria**
- Unverifiable source
- Expired deadline
- Misleading or scammy appearance
- Not relevant to Pakistani audience

### 4.4 Editorial Calendar

| Day | Activity |
|-----|----------|
| Monday | Review and add weekend announcements |
| Tuesday | Check international scholarship deadlines |
| Wednesday | Newsletter preparation |
| Thursday | Newsletter send |
| Friday | Community sourcing (check what's being shared) |
| Saturday | Review upcoming deadlines, update featured |
| Sunday | Light monitoring |

### 4.5 Content Lifespan

- Opportunities auto-archive after deadline passes
- Archived content remains accessible but de-prioritized
- "Ending Soon" flag for opportunities expiring within 7 days

---

## 5. Information Architecture

### 5.1 Sitemap

```
technewpk.com
│
├── / (Homepage)
│   ├── Hero: Latest featured opportunity
│   ├── Section: This Week's Highlights
│   ├── Section: By Category (compact)
│   ├── Section: Ending Soon
│   └── CTA: Subscribe
│
├── /hackathons
│   ├── Filter bar (location, type, deadline)
│   └── Listing grid/list
│
├── /events
│   ├── Filter bar
│   └── Listing grid/list
│
├── /scholarships
│   ├── Filter bar
│   └── Listing grid/list
│
├── /grants
│   ├── Filter bar
│   └── Listing grid/list
│
├── /conferences
│   ├── Filter bar
│   └── Listing grid/list
│
├── /courses
│   ├── Filter bar
│   └── Listing grid/list
│
├── /opportunity/[slug] (Detail page)
│   ├── Full description
│   ├── Key details sidebar
│   ├── Apply/Learn more button
│   └── Related opportunities
│
├── /subscribe
│   ├── Email signup form
│   ├── Preference selection (categories)
│   └── Frequency choice (instant/weekly)
│
├── /about
│   ├── Mission
│   ├── Team (optional)
│   └── Contact
│
├── /archive
│   └── Past opportunities (searchable)
│
└── /api
    ├── /api/subscribe (POST)
    ├── /api/newsletter/send (protected)
    └── /api/revalidate (Sanity webhook)
```

### 5.2 URL Structure

| Page | URL Pattern |
|------|-------------|
| Homepage | `/` |
| Category listing | `/{category}` |
| Filtered listing | `/{category}?city=lahore&type=online` |
| Opportunity detail | `/opportunity/{slug}` |
| Subscribe | `/subscribe` |
| About | `/about` |
| Archive | `/archive` |

### 5.3 Navigation Structure

**Primary Navigation (Header)**
```
[Logo: TechNewPk]    Hackathons | Events | Scholarships | Grants | Conferences | Courses    [Subscribe]
```

**Mobile Navigation**
- Hamburger menu with same links
- Sticky subscribe CTA at bottom

**Footer**
```
TechNewPk
Pakistan's Tech Opportunities, Daily

Categories: Hackathons, Events, Scholarships, Grants, Conferences, Courses
Pages: About, Archive, Subscribe
Social: Twitter, LinkedIn

© 2025 TechNewPk
```

---

## 6. Technical Architecture

### 6.1 Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Framework** | Next.js 14 (App Router) | SSG/ISR for speed, great DX |
| **CMS** | Sanity.io | Familiar, flexible, real-time |
| **Styling** | Tailwind CSS | Rapid development, consistent design |
| **Email** | Resend | Modern API, generous free tier |
| **Hosting** | Vercel | Seamless Next.js deployment |
| **Analytics** | Plausible or Umami | Privacy-focused, lightweight |
| **Domain** | technewpk.com | (or .pk if available) |

### 6.2 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USERS                                    │
│                   (Browser / Mobile)                             │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                     VERCEL EDGE                                  │
│                   (CDN + Functions)                              │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NEXT.JS APPLICATION                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │   Pages     │  │    API      │  │  Components │              │
│  │  (App Dir)  │  │   Routes    │  │             │              │
│  └─────────────┘  └─────────────┘  └─────────────┘              │
└────────┬────────────────┬───────────────────────────────────────┘
         │                │
         ▼                ▼
┌─────────────┐    ┌─────────────┐
│   SANITY    │    │   RESEND    │
│    CMS      │    │   (Email)   │
│             │    │             │
│ - Content   │    │ - Subs DB   │
│ - Assets    │    │ - Sending   │
└─────────────┘    └─────────────┘
```

### 6.3 Data Flow

**Content Publishing Flow**
```
1. Editor creates/updates opportunity in Sanity Studio
2. Sanity triggers webhook to /api/revalidate
3. Next.js revalidates affected pages (ISR)
4. Updated content live within seconds
```

**Subscription Flow**
```
1. User submits email + preferences on /subscribe
2. POST to /api/subscribe
3. Store subscriber in Resend audience (or simple DB)
4. Send welcome email via Resend
5. User receives confirmation
```

**Newsletter Flow**
```
1. Manual trigger or cron job calls /api/newsletter/send
2. Fetch latest opportunities from Sanity
3. Generate email HTML from template
4. Send via Resend to subscriber list
5. Log send status
```

### 6.4 Caching Strategy

| Content Type | Strategy | Revalidation |
|--------------|----------|--------------|
| Homepage | ISR | 60 seconds |
| Category pages | ISR | 60 seconds |
| Detail pages | ISR | On-demand (webhook) |
| Static pages (About) | SSG | Build time |
| API routes | No cache | Real-time |

### 6.5 Project Structure

```
technewpk/
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Homepage
│   ├── hackathons/
│   │   └── page.tsx
│   ├── events/
│   │   └── page.tsx
│   ├── scholarships/
│   │   └── page.tsx
│   ├── grants/
│   │   └── page.tsx
│   ├── conferences/
│   │   └── page.tsx
│   ├── courses/
│   │   └── page.tsx
│   ├── opportunity/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── subscribe/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── archive/
│   │   └── page.tsx
│   └── api/
│       ├── subscribe/
│       │   └── route.ts
│       ├── newsletter/
│       │   └── route.ts
│       └── revalidate/
│           └── route.ts
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── MobileMenu.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── Select.tsx
│   ├── opportunity/
│   │   ├── OpportunityCard.tsx
│   │   ├── OpportunityList.tsx
│   │   ├── OpportunityDetail.tsx
│   │   └── OpportunityFilters.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── FeaturedSection.tsx
│   │   ├── CategorySection.tsx
│   │   └── EndingSoonSection.tsx
│   └── subscribe/
│       ├── SubscribeForm.tsx
│       └── PreferenceSelector.tsx
│
├── lib/
│   ├── sanity/
│   │   ├── client.ts              # Sanity client config
│   │   ├── queries.ts             # GROQ queries
│   │   └── types.ts               # TypeScript types
│   ├── resend/
│   │   └── client.ts              # Resend client
│   ├── utils/
│   │   ├── dates.ts               # Date formatting
│   │   ├── filters.ts             # Filter logic
│   │   └── constants.ts           # Categories, cities, etc.
│   └── hooks/
│       └── useFilters.ts          # Filter state hook
│
├── sanity/
│   ├── sanity.config.ts           # Studio config
│   ├── schemas/
│   │   ├── index.ts
│   │   ├── opportunity.ts
│   │   └── subscriber.ts
│   └── lib/
│       └── desk.ts                # Desk structure
│
├── emails/
│   ├── templates/
│   │   ├── welcome.tsx            # Welcome email
│   │   └── newsletter.tsx         # Weekly digest
│   └── styles.ts                  # Email styles
│
├── public/
│   ├── fonts/
│   ├── images/
│   └── favicon.ico
│
├── styles/
│   └── globals.css                # Tailwind + custom
│
├── tailwind.config.ts
├── next.config.js
├── package.json
└── README.md
```

---

## 7. Sanity CMS Schema Design

### 7.1 Opportunity Schema

```typescript
// sanity/schemas/opportunity.ts

import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'opportunity',
  title: 'Opportunity',
  type: 'document',
  fields: [
    // Basic Information
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(300),
      description: 'Brief summary for cards and previews (max 300 chars)',
    }),
    defineField({
      name: 'body',
      title: 'Full Description',
      type: 'array',
      of: [{ type: 'block' }],
      description: 'Detailed information (optional)',
    }),

    // Classification
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Hackathon', value: 'hackathon' },
          { title: 'Event & Meetup', value: 'event' },
          { title: 'Scholarship', value: 'scholarship' },
          { title: 'Grant & Funding', value: 'grant' },
          { title: 'Conference', value: 'conference' },
          { title: 'Course & Certification', value: 'course' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
      description: 'E.g., AI, Web Development, Fintech, etc.',
    }),

    // Location & Format
    defineField({
      name: 'locationType',
      title: 'Location Type',
      type: 'string',
      options: {
        list: [
          { title: 'In-Person', value: 'in-person' },
          { title: 'Online', value: 'online' },
          { title: 'Hybrid', value: 'hybrid' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'city',
      title: 'City',
      type: 'string',
      options: {
        list: [
          { title: 'Lahore', value: 'lahore' },
          { title: 'Karachi', value: 'karachi' },
          { title: 'Islamabad', value: 'islamabad' },
          { title: 'Peshawar', value: 'peshawar' },
          { title: 'Faisalabad', value: 'faisalabad' },
          { title: 'Multan', value: 'multan' },
          { title: 'Quetta', value: 'quetta' },
          { title: 'National', value: 'national' },
          { title: 'International', value: 'international' },
        ],
      },
      hidden: ({ document }) => document?.locationType === 'online',
      description: 'Required for in-person/hybrid events',
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      hidden: ({ document }) => document?.locationType === 'online',
      description: 'Specific location name (optional)',
    }),

    // Dates
    defineField({
      name: 'deadline',
      title: 'Application/Registration Deadline',
      type: 'datetime',
      description: 'Leave empty for rolling or ongoing opportunities',
    }),
    defineField({
      name: 'deadlineType',
      title: 'Deadline Type',
      type: 'string',
      options: {
        list: [
          { title: 'Fixed Date', value: 'fixed' },
          { title: 'Rolling', value: 'rolling' },
          { title: 'Ongoing', value: 'ongoing' },
        ],
      },
      initialValue: 'fixed',
    }),
    defineField({
      name: 'eventDate',
      title: 'Event Date',
      type: 'datetime',
      description: 'When the event/program takes place',
    }),
    defineField({
      name: 'eventEndDate',
      title: 'Event End Date',
      type: 'datetime',
      description: 'For multi-day events',
    }),

    // Links & Resources
    defineField({
      name: 'link',
      title: 'Application/Registration Link',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'sourceLink',
      title: 'Source Link',
      type: 'url',
      description: 'Original announcement or official page',
    }),
    defineField({
      name: 'image',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    // Eligibility
    defineField({
      name: 'eligibility',
      title: 'Eligibility',
      type: 'text',
      rows: 2,
      description: 'Who can apply? E.g., "Pakistani students enrolled in university"',
    }),
    defineField({
      name: 'isInternational',
      title: 'International Opportunity',
      type: 'boolean',
      description: 'Is this an international opportunity open to Pakistanis?',
      initialValue: false,
    }),

    // Prizes/Benefits (for hackathons, scholarships)
    defineField({
      name: 'prizes',
      title: 'Prizes/Benefits',
      type: 'text',
      rows: 2,
      description: 'What participants can win or receive',
    }),

    // Organization
    defineField({
      name: 'organizer',
      title: 'Organizer',
      type: 'string',
      description: 'Company, university, or organization hosting this',
    }),

    // Editorial
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      description: 'Show in featured section on homepage',
      initialValue: false,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Draft', value: 'draft' },
          { title: 'Published', value: 'published' },
          { title: 'Archived', value: 'archived' },
        ],
      },
      initialValue: 'draft',
    }),
  ],

  // Preview configuration
  preview: {
    select: {
      title: 'title',
      category: 'category',
      deadline: 'deadline',
      media: 'image',
    },
    prepare({ title, category, deadline, media }) {
      const deadlineStr = deadline
        ? new Date(deadline).toLocaleDateString()
        : 'No deadline'
      return {
        title,
        subtitle: `${category} • ${deadlineStr}`,
        media,
      }
    },
  },

  // Default ordering
  orderings: [
    {
      title: 'Deadline (Upcoming First)',
      name: 'deadlineAsc',
      by: [{ field: 'deadline', direction: 'asc' }],
    },
    {
      title: 'Recently Added',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
})
```

### 7.2 Subscriber Schema (Optional — if storing in Sanity)

```typescript
// sanity/schemas/subscriber.ts

import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'subscriber',
  title: 'Subscriber',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'preferences',
      title: 'Category Preferences',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'Hackathons', value: 'hackathon' },
          { title: 'Events', value: 'event' },
          { title: 'Scholarships', value: 'scholarship' },
          { title: 'Grants', value: 'grant' },
          { title: 'Conferences', value: 'conference' },
          { title: 'Courses', value: 'course' },
        ],
      },
    }),
    defineField({
      name: 'frequency',
      title: 'Email Frequency',
      type: 'string',
      options: {
        list: [
          { title: 'Instant (New Opportunities)', value: 'instant' },
          { title: 'Weekly Digest', value: 'weekly' },
        ],
      },
      initialValue: 'weekly',
    }),
    defineField({
      name: 'subscribedAt',
      title: 'Subscribed At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'verified',
      title: 'Email Verified',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: 'email',
      frequency: 'frequency',
      active: 'active',
    },
    prepare({ title, frequency, active }) {
      return {
        title,
        subtitle: `${frequency} • ${active ? 'Active' : 'Unsubscribed'}`,
      }
    },
  },
})
```

### 7.3 GROQ Queries

```typescript
// lib/sanity/queries.ts

// Get all published opportunities
export const allOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published"] | order(deadline asc) {
    _id,
    title,
    slug,
    description,
    category,
    locationType,
    city,
    deadline,
    deadlineType,
    link,
    featured,
    isInternational,
    organizer,
    publishedAt,
    "imageUrl": image.asset->url
  }
`

// Get opportunities by category
export const opportunitiesByCategoryQuery = `
  *[_type == "opportunity" && status == "published" && category == $category] | order(deadline asc) {
    _id,
    title,
    slug,
    description,
    category,
    locationType,
    city,
    deadline,
    deadlineType,
    link,
    featured,
    isInternational,
    organizer,
    publishedAt,
    "imageUrl": image.asset->url
  }
`

// Get single opportunity by slug
export const opportunityBySlugQuery = `
  *[_type == "opportunity" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    body,
    category,
    tags,
    locationType,
    city,
    venue,
    deadline,
    deadlineType,
    eventDate,
    eventEndDate,
    link,
    sourceLink,
    eligibility,
    isInternational,
    prizes,
    organizer,
    featured,
    publishedAt,
    "imageUrl": image.asset->url
  }
`

// Get featured opportunities
export const featuredOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published" && featured == true] | order(deadline asc) [0...5] {
    _id,
    title,
    slug,
    description,
    category,
    deadline,
    "imageUrl": image.asset->url
  }
`

// Get opportunities ending soon (within 7 days)
export const endingSoonQuery = `
  *[_type == "opportunity" && status == "published" && deadline > now() && deadline < $weekFromNow] | order(deadline asc) {
    _id,
    title,
    slug,
    category,
    deadline,
    link
  }
`

// Get recent opportunities (for newsletter)
export const recentOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published" && publishedAt > $since] | order(publishedAt desc) {
    _id,
    title,
    slug,
    description,
    category,
    deadline,
    link
  }
`
```

---

## 8. Design System

### 8.1 Design Principles

| Principle | Application |
|-----------|-------------|
| **Editorial First** | Typography-driven, newspaper-inspired hierarchy |
| **Scannable** | Clear headings, consistent card layouts |
| **Minimal Chrome** | Content is the interface; few decorative elements |
| **High Contrast** | Readable on all screens and lighting conditions |
| **Purposeful Color** | Color used sparingly for meaning (deadlines, categories) |

### 8.2 Typography

```css
/* Font Stack */
--font-heading: 'Newsreader', Georgia, serif;     /* Editorial headlines */
--font-body: 'Inter', system-ui, sans-serif;      /* UI and body text */
--font-mono: 'JetBrains Mono', monospace;         /* Code, dates */

/* Scale */
--text-xs: 0.75rem;      /* 12px - Labels */
--text-sm: 0.875rem;     /* 14px - Small text */
--text-base: 1rem;       /* 16px - Body */
--text-lg: 1.125rem;     /* 18px - Lead text */
--text-xl: 1.25rem;      /* 20px - Card titles */
--text-2xl: 1.5rem;      /* 24px - Section headers */
--text-3xl: 1.875rem;    /* 30px - Page titles */
--text-4xl: 2.25rem;     /* 36px - Hero headlines */
--text-5xl: 3rem;        /* 48px - Masthead */
```

### 8.3 Color Palette

```css
/* Neutral (Primary) */
--gray-50: #FAFAFA;
--gray-100: #F4F4F5;
--gray-200: #E4E4E7;
--gray-300: #D4D4D8;
--gray-400: #A1A1AA;
--gray-500: #71717A;
--gray-600: #52525B;
--gray-700: #3F3F46;
--gray-800: #27272A;
--gray-900: #18181B;
--gray-950: #09090B;

/* Accent (Green - Pakistan flag inspired, used sparingly) */
--green-500: #01411C;    /* Dark green - headers, primary actions */
--green-400: #046A38;    /* Medium green - hover states */
--green-100: #DCFCE7;    /* Light green - subtle backgrounds */

/* Semantic */
--red-500: #EF4444;      /* Urgent/Ending Soon */
--amber-500: #F59E0B;    /* Warning */
--blue-500: #3B82F6;     /* Links */

/* Background */
--bg-primary: #FFFFFF;
--bg-secondary: #FAFAFA;
--bg-paper: #FBF9F7;     /* Slight warm tint, newspaper feel */
```

### 8.4 Spacing Scale

```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
```

### 8.5 Component Styles

**Card**
```css
.card {
  background: var(--bg-primary);
  border: 1px solid var(--gray-200);
  border-radius: 0;              /* Sharp corners for editorial feel */
  padding: var(--space-4);
  transition: border-color 0.15s;
}
.card:hover {
  border-color: var(--gray-400);
}
```

**Button**
```css
.btn-primary {
  background: var(--gray-900);
  color: white;
  padding: var(--space-3) var(--space-6);
  font-weight: 500;
  border-radius: 0;
}
.btn-secondary {
  background: transparent;
  color: var(--gray-900);
  border: 1px solid var(--gray-300);
  padding: var(--space-3) var(--space-6);
}
```

**Badge (Categories)**
```css
.badge {
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: var(--space-1) var(--space-2);
  background: var(--gray-100);
  color: var(--gray-600);
}
.badge-hackathon { background: #DBEAFE; color: #1E40AF; }
.badge-event { background: #FEF3C7; color: #92400E; }
.badge-scholarship { background: #D1FAE5; color: #065F46; }
.badge-grant { background: #EDE9FE; color: #5B21B6; }
.badge-conference { background: #FCE7F3; color: #9D174D; }
.badge-course { background: #FFEDD5; color: #9A3412; }
```

### 8.6 Grid System

```css
/* Main container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

/* Content grid */
.grid-main {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--space-6);
}

/* Responsive breakpoints */
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
```

### 8.7 Visual References

**Masthead Style**
```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│                        T E C H N E W P K                        │
│               Pakistan's Tech Opportunities, Daily              │
│                                                                 │
│  ─────────────────────────────────────────────────────────────  │
│  Friday, January 30, 2025                                       │
└─────────────────────────────────────────────────────────────────┘
```

**Card Layout**
```
┌─────────────────────────────────────────┐
│ [HACKATHON]                    3 days ↗ │
│                                         │
│ NASA Space Apps Challenge 2025          │
│                                         │
│ Build solutions to real-world           │
│ problems using NASA data...             │
│                                         │
│ 🌍 Online  •  NASA                       │
└─────────────────────────────────────────┘
```

---

## 9. Page-by-Page Breakdown

### 9.1 Homepage

**Purpose**: Showcase the best and most urgent opportunities

**Sections**:

1. **Masthead**
   - Logo/site name
   - Tagline
   - Current date

2. **Hero Section**
   - Single featured opportunity (large card)
   - High-impact visual

3. **This Week's Highlights**
   - 4-6 curated opportunities
   - Mix of categories
   - Manual curation via "featured" flag

4. **Ending Soon**
   - Opportunities with deadlines within 7 days
   - Urgency indicator
   - Compact list format

5. **Browse by Category**
   - 6 category cards
   - Count of active opportunities per category
   - Quick access to filtered views

6. **Subscribe CTA**
   - Brief value proposition
   - Email input
   - Category preference selection

**Data Requirements**:
- Featured opportunities (1 hero + 5 highlights)
- Ending soon (deadline < 7 days)
- Category counts

### 9.2 Category Pages (Hackathons, Events, etc.)

**Purpose**: Browse and filter all opportunities in a category

**Layout**:

1. **Header**
   - Category name
   - Brief description
   - Count of opportunities

2. **Filter Bar**
   - Location dropdown (cities + National + Remote)
   - Type toggle (In-person / Online / Hybrid)
   - Sort: Deadline / Recently Added
   - Clear filters button

3. **Results Grid**
   - Card layout (2-3 columns on desktop)
   - List option for compact viewing
   - Lazy loading or pagination

4. **Empty State**
   - Friendly message if no results
   - Suggestion to adjust filters

**URL Pattern**: `/hackathons?city=lahore&type=online`

### 9.3 Opportunity Detail Page

**Purpose**: Full information about a single opportunity

**Layout**:

1. **Breadcrumb**
   - Home > Category > Title

2. **Header**
   - Category badge
   - Title (large)
   - Organizer
   - Deadline with countdown

3. **Action Bar**
   - Primary: "Apply / Register" button (external link)
   - Secondary: Share button
   - Source link

4. **Key Details Sidebar**
   - Format (Online/In-person/Hybrid)
   - Location (if applicable)
   - Event date(s)
   - Eligibility
   - Prizes/Benefits

5. **Full Description**
   - Rich text body
   - Formatted nicely

6. **Related Opportunities**
   - 3-4 similar opportunities
   - Same category or tags

**URL Pattern**: `/opportunity/nasa-space-apps-2025`

### 9.4 Subscribe Page

**Purpose**: Email signup with preferences

**Layout**:

1. **Value Proposition**
   - What they'll receive
   - Frequency options

2. **Form**
   - Email input (required)
   - Category checkboxes (default: all selected)
   - Frequency: Weekly digest / Instant alerts
   - Submit button

3. **Privacy Note**
   - No spam promise
   - Unsubscribe anytime

4. **Success State**
   - Confirmation message
   - What to expect next

### 9.5 About Page

**Purpose**: Mission, credibility, contact

**Sections**:

1. **Mission Statement**
   - Why TechNewPk exists
   - Who it's for

2. **How It Works**
   - Brief explanation of curation process
   - Quality standards

3. **Submit an Opportunity**
   - Form or email for submissions
   - Guidelines

4. **Contact**
   - Email
   - Social links (Twitter, LinkedIn)

### 9.6 Archive Page

**Purpose**: Access past opportunities

**Layout**:

1. **Search**
   - Full-text search
   - Filter by category

2. **Results**
   - All opportunities (including past deadline)
   - Clear "Expired" badge
   - Sorted by deadline (past first or recent first)

---

## 10. Component Library

### 10.1 Core Components

| Component | Props | Description |
|-----------|-------|-------------|
| `Button` | variant, size, href, onClick | Primary/secondary/ghost buttons |
| `Badge` | category, size | Category labels with colors |
| `Card` | as, className | Container with hover state |
| `Input` | type, label, error | Text/email inputs |
| `Select` | options, value, onChange | Dropdown selects |
| `Checkbox` | label, checked, onChange | For preferences |

### 10.2 Layout Components

| Component | Props | Description |
|-----------|-------|-------------|
| `Header` | - | Site header with navigation |
| `Footer` | - | Site footer |
| `Container` | size | Max-width wrapper |
| `Grid` | cols, gap | Responsive grid |
| `Section` | title, subtitle | Page sections |

### 10.3 Opportunity Components

| Component | Props | Description |
|-----------|-------|-------------|
| `OpportunityCard` | opportunity, variant | Card display (default/compact/featured) |
| `OpportunityList` | opportunities, layout | Grid or list of cards |
| `OpportunityDetail` | opportunity | Full detail view |
| `OpportunityFilters` | filters, onChange | Filter controls |
| `DeadlineCountdown` | deadline | "3 days left" display |
| `CategoryBadge` | category | Styled category label |

### 10.4 Home Components

| Component | Props | Description |
|-----------|-------|-------------|
| `Masthead` | - | Site logo and tagline |
| `HeroCard` | opportunity | Large featured card |
| `FeaturedGrid` | opportunities | 4-6 highlighted items |
| `EndingSoonList` | opportunities | Urgent deadlines |
| `CategoryNav` | categories, counts | Browse by category |

### 10.5 Subscribe Components

| Component | Props | Description |
|-----------|-------|-------------|
| `SubscribeForm` | onSubmit | Full subscribe form |
| `InlineSubscribe` | - | Compact homepage CTA |
| `PreferenceSelector` | selected, onChange | Category checkboxes |

---

## 11. Email & Newsletter System

### 11.1 Email Types

| Type | Trigger | Content |
|------|---------|---------|
| **Welcome** | New subscription | Introduction, what to expect |
| **Weekly Digest** | Thursday (scheduled) | Week's opportunities summary |
| **Instant Alert** | New opportunity (optional) | Single opportunity notification |
| **Verification** | Signup (optional) | Confirm email address |

### 11.2 Resend Setup

```typescript
// lib/resend/client.ts
import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY)

// Audience management
export const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID
```

### 11.3 Email Templates

**Welcome Email Structure**
```
Subject: Welcome to TechNewPk 🇵🇰

# Welcome to TechNewPk!

You're now subscribed to Pakistan's tech opportunities digest.

**What you'll receive:**
- Weekly roundup every Thursday
- Hackathons, scholarships, events, and more
- Curated for Pakistani tech community

**Your preferences:**
- Categories: [Selected categories]
- Frequency: [Weekly/Instant]

Browse current opportunities: [Link]

---
TechNewPk
Unsubscribe: [Link]
```

**Weekly Digest Structure**
```
Subject: TechNewPk Weekly — Jan 27, 2025

# This Week in Pakistan Tech

[Featured opportunity - large]

## 🏆 Hackathons
- [Opportunity 1]
- [Opportunity 2]

## 📚 Scholarships
- [Opportunity 1]

## 🎤 Events
- [Opportunity 1]
- [Opportunity 2]

## ⚠️ Ending Soon
- [Opportunity] - 2 days left
- [Opportunity] - 4 days left

---
Browse all: technewpk.com
Unsubscribe: [Link]
```

### 11.4 API Routes

```typescript
// app/api/subscribe/route.ts
import { resend, AUDIENCE_ID } from '@/lib/resend/client'
import { WelcomeEmail } from '@/emails/templates/welcome'

export async function POST(request: Request) {
  const { email, preferences, frequency } = await request.json()

  // Validate email
  if (!email || !email.includes('@')) {
    return Response.json({ error: 'Invalid email' }, { status: 400 })
  }

  try {
    // Add to Resend audience
    await resend.contacts.create({
      audienceId: AUDIENCE_ID,
      email,
      unsubscribed: false,
      // Store preferences in custom fields or separate DB
    })

    // Send welcome email
    await resend.emails.send({
      from: 'TechNewPk <hello@technewpk.com>',
      to: email,
      subject: 'Welcome to TechNewPk 🇵🇰',
      react: WelcomeEmail({ preferences }),
    })

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: 'Subscription failed' }, { status: 500 })
  }
}
```

### 11.5 Newsletter Scheduling

Options for weekly send:

1. **Manual trigger** - Admin hits a button/endpoint
2. **Vercel Cron** - Schedule `/api/newsletter/send` 
3. **External service** - Use cron-job.org or similar

```typescript
// vercel.json
{
  "crons": [
    {
      "path": "/api/newsletter/send",
      "schedule": "0 9 * * 4"  // Every Thursday at 9 AM
    }
  ]
}
```

---

## 12. SEO Strategy

### 12.1 Technical SEO

**Meta Tags (per page)**
```tsx
export const metadata: Metadata = {
  title: 'Hackathons in Pakistan | TechNewPk',
  description: 'Find upcoming hackathons in Pakistan. Compete, build, and win prizes at coding competitions in Lahore, Karachi, Islamabad and online.',
  openGraph: {
    title: 'Hackathons in Pakistan | TechNewPk',
    description: '...',
    url: 'https://technewpk.com/hackathons',
    siteName: 'TechNewPk',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '...',
    description: '...',
  },
}
```

**Structured Data (JSON-LD)**
```tsx
// For opportunity pages
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Event', // or 'Scholarship', etc.
  name: opportunity.title,
  startDate: opportunity.eventDate,
  endDate: opportunity.eventEndDate,
  location: {
    '@type': opportunity.locationType === 'online' ? 'VirtualLocation' : 'Place',
    name: opportunity.venue || opportunity.city,
  },
  organizer: {
    '@type': 'Organization',
    name: opportunity.organizer,
  },
  url: opportunity.link,
}
```

### 12.2 URL Strategy

- Clean, readable URLs: `/hackathons`, `/opportunity/nasa-space-apps-2025`
- Canonical URLs for filtered pages
- Proper 404 handling

### 12.3 Content SEO

**Target Keywords**:
- "hackathons in pakistan"
- "tech scholarships for pakistani students"
- "coding events lahore/karachi/islamabad"
- "tech conferences pakistan 2025"
- "free online courses for pakistanis"

**Content Opportunities**:
- Category landing page copy
- Opportunity descriptions (unique, not just copied)
- Blog/resources section (future)

### 12.4 Performance

- Core Web Vitals targets: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Image optimization via Next.js Image
- Font subsetting
- Minimal JavaScript

---

## 13. Development Phases

### Phase 1: Foundation (Week 1-2)

**Goal**: Basic infrastructure and content structure

**Tasks**:
- [ ] Initialize Next.js project with App Router
- [ ] Set up Tailwind CSS with custom theme
- [ ] Initialize Sanity project and configure Studio
- [ ] Create opportunity schema
- [ ] Set up Sanity client and basic queries
- [ ] Deploy to Vercel (staging)
- [ ] Connect custom domain

**Deliverables**:
- Working development environment
- Sanity Studio accessible
- Basic Next.js app deployed

---

### Phase 2: Core Pages (Week 3-4)

**Goal**: All main pages functional

**Tasks**:
- [ ] Build layout components (Header, Footer, Container)
- [ ] Create homepage with sections
- [ ] Build category listing pages
- [ ] Create opportunity detail page
- [ ] Implement filtering system
- [ ] Add responsive design
- [ ] Set up ISR/revalidation

**Deliverables**:
- Fully navigable site
- Content displays correctly
- Filters work

---

### Phase 3: Design Polish (Week 5)

**Goal**: Production-quality design

**Tasks**:
- [ ] Refine typography and spacing
- [ ] Polish card and button styles
- [ ] Add hover states and micro-interactions
- [ ] Implement masthead/branding
- [ ] Optimize for mobile
- [ ] Add loading states
- [ ] Create empty states

**Deliverables**:
- Visually polished site
- Consistent design system

---

### Phase 4: Newsletter System (Week 6)

**Goal**: Email subscription working

**Tasks**:
- [ ] Set up Resend account and verify domain
- [ ] Create subscribe page and form
- [ ] Build subscribe API route
- [ ] Design welcome email template
- [ ] Design weekly digest template
- [ ] Test email delivery
- [ ] Add inline subscribe CTA to homepage

**Deliverables**:
- Working subscription flow
- Email templates ready

---

### Phase 5: Content & Testing (Week 7)

**Goal**: Real content and quality assurance

**Tasks**:
- [ ] Add 20-30 real opportunities
- [ ] Write category page copy
- [ ] Create About page content
- [ ] Test all user flows
- [ ] Cross-browser testing
- [ ] Performance optimization
- [ ] Fix bugs

**Deliverables**:
- Site populated with real content
- All bugs fixed

---

### Phase 6: Launch (Week 8)

**Goal**: Public launch

**Tasks**:
- [ ] Final review and QA
- [ ] Set up analytics (Plausible/Umami)
- [ ] Configure production environment
- [ ] Launch newsletter announcement
- [ ] Social media presence setup
- [ ] Submit to search engines
- [ ] Announce launch

**Deliverables**:
- Live site
- First subscribers

---

## 14. Deployment & Infrastructure

### 14.1 Vercel Configuration

```json
// vercel.json
{
  "framework": "nextjs",
  "regions": ["sin1"],  // Singapore - closest to Pakistan
  "crons": [
    {
      "path": "/api/newsletter/send",
      "schedule": "0 9 * * 4"
    }
  ]
}
```

### 14.2 Environment Variables

```bash
# .env.local

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxxx
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=xxxxx  # For mutations
SANITY_REVALIDATE_SECRET=xxxxx  # Webhook secret

# Resend
RESEND_API_KEY=re_xxxxx
RESEND_AUDIENCE_ID=xxxxx

# Site
NEXT_PUBLIC_SITE_URL=https://technewpk.com
```

### 14.3 Sanity Webhook (for on-demand revalidation)

```typescript
// app/api/revalidate/route.ts
import { revalidatePath, revalidateTag } from 'next/cache'
import { NextRequest } from 'next/server'

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get('secret')
  
  if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return Response.json({ message: 'Invalid secret' }, { status: 401 })
  }

  const body = await request.json()
  const { _type, slug, category } = body

  if (_type === 'opportunity') {
    // Revalidate the specific opportunity page
    if (slug?.current) {
      revalidatePath(`/opportunity/${slug.current}`)
    }
    // Revalidate the category page
    if (category) {
      revalidatePath(`/${category}s`)  // hackathon -> /hackathons
    }
    // Revalidate homepage
    revalidatePath('/')
  }

  return Response.json({ revalidated: true })
}
```

### 14.4 Domain Setup

1. Register `technewpk.com` (or .pk)
2. Add to Vercel project
3. Configure DNS
4. Enable HTTPS (automatic)
5. Set up email domain for Resend (`hello@technewpk.com`)

---

## 15. Future Roadmap (v2, v3)

### v2 Features (Post-Launch)

| Feature | Description | Priority |
|---------|-------------|----------|
| **Jobs & Internships** | Dedicated section for tech jobs | High |
| **User Accounts** | Save opportunities, preferences | Medium |
| **Push Notifications** | Browser push for new opportunities | Medium |
| **Community Submissions** | Users submit opportunities | High |
| **Search** | Full-text search across all content | High |
| **Calendar Integration** | Add to Google/Apple Calendar | Low |
| **Dark Mode** | Theme toggle | Low |

### v3 Features (Future)

| Feature | Description |
|---------|-------------|
| **Automated Scraping** | Semi-automated content collection |
| **API Access** | Public API for developers |
| **Mobile App** | React Native app |
| **Telegram/WhatsApp Bot** | Channel for updates |
| **Recommendations** | Personalized suggestions based on history |
| **Company Profiles** | Organizer pages with all their opportunities |
| **Analytics Dashboard** | Insights for organizers |

### Potential Monetization (If Needed)

- Sponsored/featured listings
- Premium placement for companies
- Job board fees
- Partnership with universities/bootcamps

---

## 16. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| **Content drought** | Medium | High | Build backlog before launch; set up submission flow early |
| **Stale content** | Medium | High | Automated deadline checks; regular curation schedule |
| **Low initial traffic** | High | Medium | Leverage personal network; post in relevant communities |
| **Email deliverability** | Low | Medium | Proper domain authentication; warm up sending |
| **Scope creep** | Medium | Medium | Strict MVP; defer features to v2 |
| **Burnout (solo maintainer)** | Medium | High | Sustainable pace; consider contributors later |

---

## Quick Reference

### Commands

```bash
# Development
npm run dev           # Start Next.js dev server
npm run sanity        # Start Sanity Studio

# Build
npm run build         # Build for production
npm run start         # Start production server

# Sanity
npx sanity deploy     # Deploy Sanity Studio
```

### Key Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Homepage |
| `sanity/schemas/opportunity.ts` | Content schema |
| `lib/sanity/queries.ts` | GROQ queries |
| `components/opportunity/OpportunityCard.tsx` | Main card component |
| `app/api/subscribe/route.ts` | Subscription endpoint |

---

## Next Steps

1. **Review this plan** — Any changes or additions?
2. **Set up repositories** — Create GitHub repo
3. **Initialize projects** — Next.js + Sanity
4. **Start Phase 1** — Foundation work

---

*Last updated: January 30, 2025*
