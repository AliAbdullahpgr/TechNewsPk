'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { CITIES } from '@/lib/sanity/types'

interface OpportunityFiltersProps {
  basePath: string
}

export function OpportunityFilters({ basePath }: OpportunityFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentCity = searchParams.get('city') || ''
  const currentType = searchParams.get('type') || ''
  const currentSort = searchParams.get('sort') || 'deadline'

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`${basePath}?${params.toString()}`)
  }

  const clearFilters = () => {
    router.push(basePath)
  }

  const hasFilters = currentCity || currentType || currentSort !== 'deadline'

  return (
    <div className="bg-white p-4 rounded-md shadow-card mb-8">
      <div className="flex flex-wrap items-center gap-4">
        {/* City Filter */}
        <div className="flex items-center gap-2">
          <label htmlFor="city" className="text-sm font-medium text-text-primary whitespace-nowrap">
            City:
          </label>
          <select
            id="city"
            value={currentCity}
            onChange={(e) => updateFilter('city', e.target.value)}
            className="px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue bg-white text-text-primary cursor-pointer min-w-[120px]"
          >
            <option value="">All Cities</option>
            {CITIES.map((city) => (
              <option key={city.value} value={city.value}>
                {city.label}
              </option>
            ))}
          </select>
        </div>

        {/* Location Type Filter */}
        <div className="flex items-center gap-2">
          <label htmlFor="type" className="text-sm font-medium text-text-primary whitespace-nowrap">
            Format:
          </label>
          <select
            id="type"
            value={currentType}
            onChange={(e) => updateFilter('type', e.target.value)}
            className="px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue bg-white text-text-primary cursor-pointer min-w-[100px]"
          >
            <option value="">All</option>
            <option value="in-person">In-Person</option>
            <option value="online">Online</option>
            <option value="hybrid">Hybrid</option>
          </select>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-text-primary whitespace-nowrap">
            Sort:
          </label>
          <select
            id="sort"
            value={currentSort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue bg-white text-text-primary cursor-pointer min-w-[150px]"
          >
            <option value="deadline">Deadline (Soonest)</option>
            <option value="recent">Recently Added</option>
          </select>
        </div>

        {/* Clear Filters */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="ml-auto text-sm text-accent-blue hover:text-accent-blue-dark font-medium transition-colors flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
