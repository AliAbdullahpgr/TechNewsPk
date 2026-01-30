import { Metadata } from 'next'
import { OpportunityList } from '@/components/opportunity/OpportunityList'
import { sanityFetch } from '@/lib/sanity/client'
import { archiveOpportunitiesQuery } from '@/lib/sanity/queries'
import type { Opportunity } from '@/lib/sanity/types'

export const metadata: Metadata = {
  title: 'Archive',
  description: 'Browse past tech opportunities from TechNewPk.',
}

export const revalidate = 60

async function getArchivedOpportunities(): Promise<Opportunity[]> {
  try {
    return await sanityFetch<Opportunity[]>({
      query: archiveOpportunitiesQuery,
    })
  } catch {
    return []
  }
}

export default async function ArchivePage() {
  const opportunities = await getArchivedOpportunities()

  return (
    <div className="container-main section">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-semibold mb-2">Archive</h1>
        <p className="text-gray-600">
          Browse all past and current opportunities. Past opportunities are marked as expired.
        </p>
        <p className="text-sm text-gray-400 mt-2">
          {opportunities.length} total opportunit{opportunities.length === 1 ? 'y' : 'ies'}
        </p>
      </div>

      <OpportunityList opportunities={opportunities} />
    </div>
  )
}
