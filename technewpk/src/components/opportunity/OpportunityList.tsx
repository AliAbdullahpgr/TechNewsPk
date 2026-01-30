import { OpportunityCard } from './OpportunityCard'
import type { Opportunity } from '@/lib/sanity/types'

interface OpportunityListProps {
  opportunities: Opportunity[]
  layout?: 'grid' | 'list'
}

export function OpportunityList({ opportunities, layout = 'grid' }: OpportunityListProps) {
  if (opportunities.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No opportunities found.</p>
        <p className="text-sm text-gray-400 mt-2">
          Try adjusting your filters or check back later.
        </p>
      </div>
    )
  }

  if (layout === 'list') {
    return (
      <div className="space-y-4">
        {opportunities.map((opportunity) => (
          <OpportunityCard
            key={opportunity._id}
            opportunity={opportunity}
            variant="compact"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {opportunities.map((opportunity) => (
        <OpportunityCard
          key={opportunity._id}
          opportunity={opportunity}
        />
      ))}
    </div>
  )
}
