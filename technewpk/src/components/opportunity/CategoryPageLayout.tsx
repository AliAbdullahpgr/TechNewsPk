import Link from 'next/link'
import { Suspense } from 'react'
import { OpportunityCard } from '@/components/opportunity/OpportunityCard'
import { OpportunityFilters } from '@/components/opportunity/OpportunityFilters'
import { CATEGORIES, type CategoryCounts, type Opportunity } from '@/lib/sanity/types'

interface CategoryPageLayoutProps {
  title: string
  description: string
  basePath: string
  opportunities: Opportunity[]
  recentOpportunities: Opportunity[]
  categoryCounts?: CategoryCounts | null
  emptyTitle?: string
  emptyHint?: string
}

export function CategoryPageLayout({
  title,
  description,
  basePath,
  opportunities,
  recentOpportunities,
  categoryCounts,
  emptyTitle,
  emptyHint,
}: CategoryPageLayoutProps) {
  const activeSlug = basePath.replace('/', '')
  const totalLabel = `${opportunities.length} opportunit${opportunities.length === 1 ? 'y' : 'ies'} available`
  const recentItems = recentOpportunities.slice(0, 4)

  return (
    <div className="bg-bg-light py-10">
      <div className="container-main">
        <div className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-red">Home</Link>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-text-primary font-semibold">{title}</span>
        </div>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-text-primary mb-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            {title}
          </h1>
          <p className="text-text-secondary">
            {description}
          </p>
          <p className="text-sm text-text-secondary mt-2">
            {totalLabel}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-10">
          <div>
            <Suspense fallback={<div className="h-12 bg-white border border-gray-200 animate-pulse" />}>
              <OpportunityFilters basePath={basePath} />
            </Suspense>

            <div className="bg-white border border-gray-200 p-6">
              {opportunities.length > 0 ? (
                <div className="flex flex-col space-y-6">
                  {opportunities.map((opportunity) => (
                    <OpportunityCard key={opportunity._id} opportunity={opportunity} variant="row" />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-text-secondary text-lg">{emptyTitle || 'No opportunities found.'}</p>
                  <p className="text-text-secondary mt-2">{emptyHint || 'Try adjusting your filters or check back later.'}</p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-10">
            <div className="bg-white border border-gray-200 p-4">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-accent-world text-white text-xs font-bold px-4 py-2 uppercase">Recent Posts</span>
                <div className="flex-1 h-px bg-accent-world" />
              </div>
              <div>
                {recentItems.length > 0 ? (
                  recentItems.map((opportunity) => (
                    <OpportunityCard key={opportunity._id} opportunity={opportunity} variant="compact" />
                  ))
                ) : (
                  <p className="text-sm text-text-secondary">No recent posts yet.</p>
                )}
              </div>
            </div>

            <div className="bg-white border border-gray-200 p-4">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-accent-sports text-white text-xs font-bold px-4 py-2 uppercase">Categories</span>
                <div className="flex-1 h-px bg-accent-sports" />
              </div>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => {
                  const isActive = cat.slug === activeSlug
                  const count = categoryCounts ? categoryCounts[cat.value] : null
                  return (
                    <Link
                      key={cat.value}
                      href={`/${cat.slug}`}
                      className={`flex items-center justify-between px-3 py-2 border border-gray-200 text-sm font-bold uppercase transition-colors ${
                        isActive ? 'bg-black text-white border-black' : 'bg-white text-text-primary hover:bg-black hover:text-white'
                      }`}
                    >
                      <span>{cat.name}</span>
                      {count !== null && (
                        <span className={`${isActive ? 'bg-brand-yellow text-black' : 'bg-brand-red text-white'} text-xs font-bold px-2 py-0.5`}>
                          {count}
                        </span>
                      )}
                    </Link>
                  )
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
