import Link from 'next/link'
import { CategoryBadge } from '@/components/opportunity/CategoryBadge'
import { DeadlineCountdown } from '@/components/opportunity/DeadlineCountdown'
import type { Opportunity } from '@/lib/sanity/types'

interface EndingSoonSectionProps {
  opportunities: Opportunity[]
}

export function EndingSoonSection({ opportunities }: EndingSoonSectionProps) {
  return (
    <div className="space-y-4">
      {opportunities.map((opportunity) => (
        <Link
          key={opportunity._id}
          href={`/opportunity/${opportunity.slug?.current}`}
          className="flex items-center justify-between p-4 bg-white border border-gray-200 hover:border-gray-400 transition-colors"
        >
          <div className="flex items-center gap-4">
            <CategoryBadge category={opportunity.category} size="sm" />
            <span className="font-medium text-gray-900">
              {opportunity.title}
            </span>
          </div>
          <DeadlineCountdown deadline={opportunity.deadline} urgent />
        </Link>
      ))}
    </div>
  )
}
