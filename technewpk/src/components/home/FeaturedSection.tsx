import { OpportunityCard } from '@/components/opportunity/OpportunityCard'
import type { Opportunity } from '@/lib/sanity/types'

interface FeaturedSectionProps {
  opportunities: Opportunity[]
}

export function FeaturedSection({ opportunities }: FeaturedSectionProps) {
  if (opportunities.length === 0) {
    return null
  }

  const [hero, ...rest] = opportunities

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Hero Card - Large Featured */}
      {hero && (
        <div className="lg:row-span-2">
          <OpportunityCard opportunity={hero} variant="featured" />
        </div>
      )}

      {/* Remaining Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
        {rest.slice(0, 4).map((opportunity) => (
          <OpportunityCard
            key={opportunity._id}
            opportunity={opportunity}
            variant="compact"
          />
        ))}
      </div>
    </div>
  )
}
