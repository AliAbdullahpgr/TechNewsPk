// GROQ Queries for TechNewPk

// Base fields for opportunity cards
const opportunityCardFields = `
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
`

// Full fields for detail pages
const opportunityDetailFields = `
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
`

// Get all published opportunities
export const allOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published"] | order(deadline asc) {
    ${opportunityCardFields}
  }
`

// Get recent opportunities for sidebar widgets
export const recentOpportunitiesSidebarQuery = `
  *[_type == "opportunity" && status == "published"] | order(publishedAt desc) [0...5] {
    ${opportunityCardFields}
  }
`

// Get opportunities by category
export const opportunitiesByCategoryQuery = `
  *[_type == "opportunity" && status == "published" && category == $category] | order(deadline asc) {
    ${opportunityCardFields}
  }
`

// Get single opportunity by slug
export const opportunityBySlugQuery = `
  *[_type == "opportunity" && slug.current == $slug][0] {
    ${opportunityDetailFields}
  }
`

// Get featured opportunities (for homepage)
export const featuredOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published" && featured == true] | order(deadline asc) [0...6] {
    ${opportunityCardFields}
  }
`

// Get opportunities ending soon (within 7 days)
export const endingSoonQuery = `
  *[_type == "opportunity" && status == "published" && deadline > now() && deadline < $weekFromNow] | order(deadline asc) [0...5] {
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

// Get opportunities count by category
export const categoryCounts = `
  {
    "hackathon": count(*[_type == "opportunity" && status == "published" && category == "hackathon"]),
    "event": count(*[_type == "opportunity" && status == "published" && category == "event"]),
    "scholarship": count(*[_type == "opportunity" && status == "published" && category == "scholarship"]),
    "grant": count(*[_type == "opportunity" && status == "published" && category == "grant"]),
    "conference": count(*[_type == "opportunity" && status == "published" && category == "conference"]),
    "course": count(*[_type == "opportunity" && status == "published" && category == "course"])
  }
`

// Get related opportunities (same category, different id)
export const relatedOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published" && category == $category && _id != $currentId] | order(deadline asc) [0...4] {
    ${opportunityCardFields}
  }
`

// Get all opportunities for archive (including past)
export const archiveOpportunitiesQuery = `
  *[_type == "opportunity" && (status == "published" || status == "archived")] | order(deadline desc) {
    ${opportunityCardFields}
  }
`

// Search opportunities
export const searchOpportunitiesQuery = `
  *[_type == "opportunity" && status == "published" && (
    title match $searchTerm ||
    description match $searchTerm ||
    organizer match $searchTerm
  )] | order(deadline asc) {
    ${opportunityCardFields}
  }
`
