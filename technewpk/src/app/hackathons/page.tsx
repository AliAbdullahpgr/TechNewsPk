import { Metadata } from 'next'
import { CategoryPageLayout } from '@/components/opportunity/CategoryPageLayout'
import { sanityFetch } from '@/lib/sanity/client'
import { categoryCounts, opportunitiesByCategoryQuery, recentOpportunitiesSidebarQuery } from '@/lib/sanity/queries'
import type { Opportunity, LocationType, City, CategoryCounts } from '@/lib/sanity/types'

export const metadata: Metadata = {
  title: 'Hackathons in Pakistan',
  description: 'Find upcoming hackathons in Pakistan. Compete, build, and win prizes at coding competitions in Lahore, Karachi, Islamabad and online.',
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
      params: { category: 'hackathon' },
    })

    // Apply filters
    if (filters.city) {
      opportunities = opportunities.filter((o) => o.city === filters.city)
    }
    if (filters.type) {
      opportunities = opportunities.filter((o) => o.locationType === filters.type)
    }

    // Apply sorting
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

export default async function HackathonsPage({ searchParams }: PageProps) {
  const [opportunities, recentOpportunities, counts] = await Promise.all([
    getOpportunities(searchParams),
    getRecentOpportunities(),
    getCategoryCounts(),
  ])

  return (
    <CategoryPageLayout
      title="Hackathons"
      description="Coding competitions, buildathons, and game jams for Pakistani developers."
      basePath="/hackathons"
      opportunities={opportunities}
      recentOpportunities={recentOpportunities}
      categoryCounts={counts}
      emptyTitle="No hackathons found."
      emptyHint="Try adjusting your filters or check back later."
    />
  )
}
