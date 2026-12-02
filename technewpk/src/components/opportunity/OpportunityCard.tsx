'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Opportunity } from '@/lib/sanity/types'

interface OpportunityCardProps {
  opportunity: Opportunity
  variant?: 'default' | 'compact' | 'hero' | 'featured' | 'row'
  index?: number
}

// Map categories to specific accent colors/classes
const getCategoryClass = (category: string) => {
  const map: Record<string, string> = {
    hackathon: 'bg-accent-tech text-white',
    event: 'bg-accent-videos text-black',
    scholarship: 'bg-accent-pakistan text-white',
    grant: 'bg-accent-business text-white',
    conference: 'bg-accent-world text-white',
    course: 'bg-accent-special text-white',
  }
  return map[category] || 'bg-black text-white'
}

export function OpportunityCard({ opportunity, variant = 'default' }: OpportunityCardProps) {
  const { title, slug, description, category, deadline, imageUrl, organizer, publishedAt } = opportunity
  const href = `/opportunity/${slug?.current}`

  const categoryClass = getCategoryClass(category)
  const dateStr = publishedAt ? new Date(publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''
  const authorLabel = organizer || 'TechNewPk'

  // 1. HERO VARIANT (Big, maybe image overlay or side-by-side)
  if (variant === 'hero' || variant === 'featured') {
    return (
      <article className="group relative w-full h-full min-h-[400px] flex flex-col justify-end overflow-hidden mb-6">
        <Link href={href} className="absolute inset-0 z-10" />
        {/* Full Background Image */}
        <div className="absolute inset-0 bg-gray-200">
          {imageUrl ? (
            <Image src={imageUrl} alt={title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" priority />
          ) : (
            <div className="w-full h-full bg-gray-800" />
          )}
          {/* Dark Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
        </div>

        <div className="relative z-20 p-6 md:p-8 max-w-3xl">
          <span className={`inline-block px-3 py-1 text-xs font-bold uppercase mb-3 ${categoryClass}`}>
            {category}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 leading-tight group-hover:underline decoration-brand-yellow decoration-2 underline-offset-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            {title}
          </h2>
          <div className="flex items-center text-gray-300 text-sm font-medium gap-4">
            <span className="uppercase text-brand-yellow font-bold">TechNews pk</span>
            <span>• {dateStr}</span>
          </div>
        </div>
      </article>
    )
  }

  // 2. COMPACT VARIANT (Sidebar or small list)
  if (variant === 'compact') {
    return (
      <article className="group mb-6 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
        <div className="flex gap-4">
          {imageUrl && (
            <div className="w-24 h-16 relative bg-gray-200 shrink-0">
              <Image src={imageUrl} alt={title} fill className="object-cover" />
            </div>
          )}
          <div className="flex-1">
            <span className={`inline-block px-2 py-0.5 text-[10px] font-bold uppercase mb-1 ${categoryClass}`}>
              {category}
            </span>
            <Link href={href}>
              <h3 className="text-sm font-bold leading-snug group-hover:text-brand-red transition-colors line-clamp-2">
                {title}
              </h3>
            </Link>
            <div className="mt-1 text-xs text-gray-500 uppercase font-bold">
              {dateStr}
            </div>
          </div>
        </div>
      </article>
    )
  }

  // 3. ROW VARIANT (Category pages, image left + content right)
  if (variant === 'row') {
    return (
      <article className="bg-white rounded-lg overflow-hidden flex flex-col md:flex-row">
        <Link href={href} className="block relative w-full md:w-5/12 h-56 md:h-auto overflow-hidden bg-gray-100">
          {imageUrl ? (
            <Image src={imageUrl} alt={title} fill className="object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold bg-gray-200">NO IMAGE</div>
          )}
        </Link>

        <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-center">
          <div className="mb-4">
            <span className={`inline-flex px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-sm ${categoryClass}`}>
              {category}
            </span>
          </div>
          <Link href={href}>
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              {title}
            </h2>
          </Link>
          <p className="text-sm md:text-base text-gray-600 line-clamp-3 mb-6 leading-relaxed">
            {description}
          </p>
          <div className="flex items-center text-[11px] md:text-xs font-bold tracking-wide text-gray-900 uppercase">
            <span className="mr-2">{authorLabel}</span>
            {dateStr && (
              <>
                <span className="text-gray-400 mx-2">•</span>
                <span className="text-gray-500 font-medium">{dateStr}</span>
              </>
            )}
          </div>
        </div>
      </article>
    )
  }

  // 4. DEFAULT VARIANT (Standard News Grid Card)
  return (
    <article className="group flex flex-col h-full mb-8">
      <Link href={href} className="block relative w-full aspect-video mb-3 overflow-hidden bg-gray-100">
        {imageUrl ? (
          <Image src={imageUrl} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold bg-gray-200">NO IMAGE</div>
        )}
        <span className={`absolute bottom-0 left-0 px-3 py-1 text-xs font-bold uppercase ${categoryClass}`}>
          {category}
        </span>
      </Link>

      <div className="flex flex-col flex-grow">
        <Link href={href} className="block group-hover:text-brand-red transition-colors">
          <h3 className="text-xl font-bold leading-tight mb-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            {title}
          </h3>
        </Link>
        <p className="text-sm text-gray-600 line-clamp-2 mb-3 leading-relaxed">
          {description}
        </p>
        <div className="mt-auto flex items-center text-xs font-bold text-gray-400 uppercase tracking-wide gap-2">
          <span className="text-black">TechNews pk</span>
          <span>•</span>
          <span>{dateStr}</span>
        </div>
      </div>
    </article>
  )
}
