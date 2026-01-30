'use client'

import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return <div className={cn('skeleton', className)} />
}

export function OpportunityCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md">
      <div className="skeleton aspect-video" />
      <div className="p-6 space-y-4">
        <div className="skeleton h-6 w-24 rounded-full" />
        <div className="space-y-2">
          <div className="skeleton h-5 w-full" />
          <div className="skeleton h-5 w-3/4" />
        </div>
        <div className="skeleton h-4 w-full" />
        <div className="skeleton h-4 w-2/3" />
        <div className="flex gap-4 pt-2">
          <div className="skeleton h-4 w-20" />
          <div className="skeleton h-4 w-24" />
        </div>
      </div>
    </div>
  )
}

export function OpportunityGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="article-grid">
      {Array.from({ length: count }).map((_, i) => (
        <OpportunityCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function HeroSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg mb-12">
      <div className="grid md:grid-cols-2">
        <div className="skeleton aspect-video md:aspect-auto md:min-h-[400px]" />
        <div className="p-8 space-y-6">
          <div className="skeleton h-8 w-32 rounded-full" />
          <div className="space-y-3">
            <div className="skeleton h-8 w-full" />
            <div className="skeleton h-8 w-4/5" />
          </div>
          <div className="space-y-2">
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-2/3" />
          </div>
          <div className="flex gap-4 pt-4">
            <div className="skeleton h-10 w-32 rounded-xl" />
            <div className="skeleton h-10 w-28 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function CategoryCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md">
      <div className="flex items-center gap-4">
        <div className="skeleton w-12 h-12 rounded-xl" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-5 w-24" />
          <div className="skeleton h-4 w-32" />
        </div>
      </div>
    </div>
  )
}

export function FilterSkeleton() {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-8">
      <div className="flex flex-wrap items-center gap-4">
        <div className="skeleton h-10 w-32 rounded-lg" />
        <div className="skeleton h-10 w-28 rounded-lg" />
        <div className="skeleton h-10 w-36 rounded-lg" />
      </div>
    </div>
  )
}
