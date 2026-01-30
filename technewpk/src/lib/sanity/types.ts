import type { PortableTextBlock } from '@portabletext/types'

export type Category =
  | 'hackathon'
  | 'event'
  | 'scholarship'
  | 'grant'
  | 'conference'
  | 'course'

export type LocationType = 'in-person' | 'online' | 'hybrid'

export type DeadlineType = 'fixed' | 'rolling' | 'ongoing'

export type OpportunityStatus = 'draft' | 'published' | 'archived'

export type City =
  | 'lahore'
  | 'karachi'
  | 'islamabad'
  | 'peshawar'
  | 'faisalabad'
  | 'multan'
  | 'quetta'
  | 'national'
  | 'international'

export interface Opportunity {
  _id: string
  title: string
  slug?: {
    current: string
  }
  description: string
  body?: PortableTextBlock[]
  category: Category
  tags?: string[]
  locationType: LocationType
  city?: City
  venue?: string
  deadline?: string
  deadlineType?: DeadlineType
  eventDate?: string
  eventEndDate?: string
  link: string
  sourceLink?: string
  imageUrl?: string
  eligibility?: string
  isInternational?: boolean
  prizes?: string
  organizer?: string
  featured?: boolean
  publishedAt?: string
  status?: OpportunityStatus
}

export interface Subscriber {
  _id: string
  email: string
  preferences?: Category[]
  frequency?: 'instant' | 'weekly'
  subscribedAt?: string
  verified?: boolean
  active?: boolean
}

export interface CategoryCounts {
  hackathon: number
  event: number
  scholarship: number
  grant: number
  conference: number
  course: number
}

// Filter types for category pages
export interface OpportunityFilters {
  city?: City | ''
  locationType?: LocationType | ''
  sort?: 'deadline' | 'recent'
}

// Category info for navigation
export interface CategoryInfo {
  name: string
  slug: string
  description: string
  singularName: string
  value: Category
}

export const CATEGORIES: CategoryInfo[] = [
  {
    name: 'Hackathons',
    slug: 'hackathons',
    description: 'Coding competitions & buildathons',
    singularName: 'Hackathon',
    value: 'hackathon',
  },
  {
    name: 'Events',
    slug: 'events',
    description: 'Tech talks, workshops & meetups',
    singularName: 'Event',
    value: 'event',
  },
  {
    name: 'Scholarships',
    slug: 'scholarships',
    description: 'Educational funding opportunities',
    singularName: 'Scholarship',
    value: 'scholarship',
  },
  {
    name: 'Grants',
    slug: 'grants',
    description: 'Project & startup funding',
    singularName: 'Grant',
    value: 'grant',
  },
  {
    name: 'Conferences',
    slug: 'conferences',
    description: 'Tech conferences & summits',
    singularName: 'Conference',
    value: 'conference',
  },
  {
    name: 'Courses',
    slug: 'courses',
    description: 'Free & discounted learning',
    singularName: 'Course',
    value: 'course',
  },
]

export const CITIES: { label: string; value: City }[] = [
  { label: 'Lahore', value: 'lahore' },
  { label: 'Karachi', value: 'karachi' },
  { label: 'Islamabad', value: 'islamabad' },
  { label: 'Peshawar', value: 'peshawar' },
  { label: 'Faisalabad', value: 'faisalabad' },
  { label: 'Multan', value: 'multan' },
  { label: 'Quetta', value: 'quetta' },
  { label: 'National', value: 'national' },
  { label: 'International', value: 'international' },
]
