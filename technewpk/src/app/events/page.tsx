import { Metadata } from 'next'
import { CategoryPageLayout } from '@/components/opportunity/CategoryPageLayout'
import { sanityFetch } from '@/lib/sanity/client'
import { categoryCounts, opportunitiesByCategoryQuery, recentOpportunitiesSidebarQuery } from '@/lib/sanity/queries'
import type { Opportunity, LocationType, City, CategoryCounts } from '@/lib/sanity/types'

export const metadata: Metadata = {
  title: 'Tech Events in Pakistan',
  description: 'Discover tech talks, workshops, meetups, and networking events happening in Lahore, Karachi, Islamabad and online.',
}

export const revalidate = 60

interface PageProps {
  searchParams: {
    city?: City
    type?: LocationType
    sort?: 'deadline' | 'recent'
  }
}

async function getOpportunities(filters: PageProps['searchParams']): Promise<Opportunity[]> {
  try {
    let opportunities = await sanityFetch<Opportunity[]>({
      query: opportunitiesByCategoryQuery,
      params: { category: 'event' },
    })

    if (filters.city) {
      opportunities = opportunities.filter((o) => o.city === filters.city)
    }
    if (filters.type) {
      opportunities = opportunities.filter((o) => o.locationType === filters.type)
    }
    if (filters.sort === 'recent') {
      opportunities.sort((a, b) => {
        const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0
        const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0
        return dateB - dateA
      })
    }

    return opportunities
  } catch {
    return []
  }
}

async function getRecentOpportunities(): Promise<Opportunity[]> {
  try {
    return await sanityFetch<Opportunity[]>({
      query: recentOpportunitiesSidebarQuery,
    })
  } catch {
    return []
  }
}

async function getCategoryCounts(): Promise<CategoryCounts | null> {
  try {
    return await sanityFetch<CategoryCounts>({
      query: categoryCounts,
    })
  } catch {
    return null
  }
}

export default async function EventsPage({ searchParams }: PageProps) {
  const [opportunities, recentOpportunities, counts] = await Promise.all([
    getOpportunities(searchParams),
    getRecentOpportunities(),
    getCategoryCounts(),
  ])

  return (
    <CategoryPageLayout
      title="Events & Meetups"
      description="Tech talks, workshops, and networking events for the Pakistani tech community."
      basePath="/events"
      opportunities={opportunities}
      recentOpportunities={recentOpportunities}
      categoryCounts={counts}
      emptyTitle="No events available at the moment."
      emptyHint="Check back soon for upcoming events."
    />
  )
}
