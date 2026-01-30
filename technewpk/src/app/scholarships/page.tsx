import { Metadata } from 'next'
import { Suspense } from 'react'
import { OpportunityCard } from '@/components/opportunity/OpportunityCard'
import { OpportunityFilters } from '@/components/opportunity/OpportunityFilters'
import { sanityFetch } from '@/lib/sanity/client'
import { opportunitiesByCategoryQuery } from '@/lib/sanity/queries'
import type { Opportunity, LocationType, City } from '@/lib/sanity/types'

export const metadata: Metadata = {
  title: 'Tech Scholarships for Pakistani Students',
  description: 'Find scholarships and educational funding opportunities for Pakistani students in tech, computer science, and engineering.',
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
      params: { category: 'scholarship' },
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

export default async function ScholarshipsPage({ searchParams }: PageProps) {
  const opportunities = await getOpportunities(searchParams)

  return (
    <div className="bg-bg-light py-10">
      <div className="container-main">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-primary mb-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            Scholarships
          </h1>
          <p className="text-text-secondary">
            Educational funding opportunities for Pakistani students in tech and engineering.
          </p>
          <p className="text-sm text-text-secondary mt-2">
            {opportunities.length} opportunit{opportunities.length === 1 ? 'y' : 'ies'} available
          </p>
        </div>

        <Suspense fallback={<div className="h-12 bg-white rounded-md animate-pulse" />}>
          <OpportunityFilters basePath="/scholarships" />
        </Suspense>

        {opportunities.length > 0 ? (
          <div className="article-grid">
            {opportunities.map((opportunity) => (
              <OpportunityCard key={opportunity._id} opportunity={opportunity} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-md shadow-card">
            <p className="text-text-secondary mb-4">No scholarships available at the moment.</p>
            <p className="text-sm text-text-secondary">Check back soon for new opportunities!</p>
          </div>
        )}
      </div>
    </div>
  )
}
