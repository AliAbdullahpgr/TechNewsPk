'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { Opportunity } from '@/lib/sanity/types'

interface OpportunityCardProps {
  opportunity: Opportunity
  variant?: 'default' | 'compact' | 'hero'
  index?: number
}

const categoryConfig: Record<string, { gradient: string; icon: string; label: string }> = {
  hackathon: {
    gradient: 'from-blue-500 to-cyan-400',
    icon: '🏆',
    label: 'Hackathon',
  },
  event: {
    gradient: 'from-amber-400 to-orange-400',
    icon: '🎤',
    label: 'Event',
  },
  scholarship: {
    gradient: 'from-emerald-500 to-teal-400',
    icon: '🎓',
    label: 'Scholarship',
  },
  grant: {
    gradient: 'from-purple-500 to-violet-400',
    icon: '💰',
    label: 'Grant',
  },
  conference: {
    gradient: 'from-red-500 to-rose-400',
    icon: '🌐',
    label: 'Conference',
  },
  course: {
    gradient: 'from-blue-600 to-indigo-500',
    icon: '📚',
    label: 'Course',
  },
}

function getDeadlineStatus(deadline?: string) {
  if (!deadline) return { label: 'Open', status: 'normal' }

  const now = new Date()
  const deadlineDate = new Date(deadline)
  const daysLeft = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

  if (daysLeft < 0) return { label: 'Expired', status: 'expired' }
  if (daysLeft === 0) return { label: 'Today!', status: 'urgent' }
  if (daysLeft === 1) return { label: '1 day left', status: 'urgent' }
  if (daysLeft <= 3) return { label: `${daysLeft} days left`, status: 'urgent' }
  if (daysLeft <= 7) return { label: `${daysLeft} days left`, status: 'soon' }
  if (daysLeft <= 30) return { label: `${daysLeft} days left`, status: 'normal' }

  return {
    label: deadlineDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    status: 'normal',
  }
}

export function OpportunityCard({ opportunity, variant = 'default', index = 0 }: OpportunityCardProps) {
  const { title, slug, description, category, deadline, organizer, imageUrl, locationType, city, prizes, isInternational } = opportunity

  const href = `/opportunity/${slug?.current}`
  const config = categoryConfig[category] || { gradient: 'from-gray-500 to-gray-400', icon: '📋', label: category }
  const deadlineInfo = getDeadlineStatus(deadline)

  // Animation delay based on index
  const animationDelay = `${index * 0.1}s`

  // Hero variant - Large featured card
  if (variant === 'hero') {
    return (
      <article
        className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
        style={{ animationDelay }}
      >
        <Link href={href} className="block">
          <div className="grid md:grid-cols-2">
            {/* Image Section */}
            <div className="relative aspect-video md:aspect-auto md:min-h-[400px] overflow-hidden">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  priority
                />
              ) : (
                <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl opacity-30">{config.icon}</span>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                  <div className="absolute bottom-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                </div>
              )}
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

              {/* International badge */}
              {isInternational && (
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-blue-600 flex items-center gap-1">
                  <span>🌍</span> International
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide text-white bg-gradient-to-r ${config.gradient} shadow-lg`}>
                  <span>{config.icon}</span>
                  {config.label}
                </span>
                {deadlineInfo.status !== 'normal' && deadlineInfo.status !== 'expired' && (
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                    deadlineInfo.status === 'urgent'
                      ? 'bg-red-100 text-red-600 animate-pulse'
                      : 'bg-amber-100 text-amber-600'
                  }`}>
                    ⏰ {deadlineInfo.label}
                  </span>
                )}
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                {title}
              </h3>

              <p className="text-gray-600 mb-6 line-clamp-3">{description}</p>

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
                {organizer && (
                  <span className="flex items-center gap-1">
                    <span className="text-gray-400">by</span>
                    <span className="font-medium text-gray-700">{organizer}</span>
                  </span>
                )}
                {locationType && (
                  <span className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${locationType === 'online' ? 'bg-green-500' : locationType === 'hybrid' ? 'bg-amber-500' : 'bg-blue-500'}`} />
                    <span className="capitalize">{locationType}</span>
                    {city && locationType !== 'online' && <span className="capitalize">• {city}</span>}
                  </span>
                )}
              </div>

              {prizes && (
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 mb-6">
                  <span className="text-xs font-semibold uppercase text-amber-600 mb-1 block">Prizes</span>
                  <span className="text-sm text-gray-700 line-clamp-2">{prizes}</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  // Compact variant
  if (variant === 'compact') {
    return (
      <article
        className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
        style={{ animationDelay }}
      >
        <Link href={href} className="block p-4">
          <div className="flex items-start gap-3">
            <span className={`w-10 h-10 rounded-lg bg-gradient-to-br ${config.gradient} flex items-center justify-center text-lg shadow-sm flex-shrink-0`}>
              {config.icon}
            </span>
            <div className="flex-1 min-w-0">
              <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide text-white bg-gradient-to-r ${config.gradient} mb-2`}>
                {config.label}
              </span>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                {title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                {organizer && <span>{organizer}</span>}
                {deadlineInfo.status === 'urgent' && (
                  <span className="text-red-500 font-medium">{deadlineInfo.label}</span>
                )}
              </div>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  // Default variant - Standard card with image
  return (
    <article
      className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
      style={{ animationDelay }}
    >
      <Link href={href} className="block h-full">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient}`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl opacity-30">{config.icon}</span>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
              <div className="absolute -bottom-5 -left-5 w-24 h-24 bg-white/10 rounded-full" />
            </div>
          )}

          {/* Deadline badge */}
          {deadlineInfo.status !== 'expired' && (
            <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
              deadlineInfo.status === 'urgent'
                ? 'bg-red-500/90 text-white'
                : deadlineInfo.status === 'soon'
                ? 'bg-amber-500/90 text-white'
                : 'bg-white/90 text-gray-700'
            }`}>
              {deadlineInfo.status === 'urgent' && <span className="mr-1">⏰</span>}
              {deadlineInfo.label}
            </div>
          )}

          {/* International badge */}
          {isInternational && (
            <div className="absolute top-3 left-3 bg-blue-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1">
              🌍 Int'l
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Category badge */}
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-white bg-gradient-to-r ${config.gradient} shadow-sm mb-3`}>
            <span className="text-xs">{config.icon}</span>
            {config.label}
          </span>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
            {title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{description}</p>

          {/* Meta */}
          <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-3">
              {organizer && (
                <span className="flex items-center gap-1">
                  <span className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center text-[10px]">
                    {organizer.charAt(0)}
                  </span>
                  <span className="truncate max-w-[100px]">{organizer}</span>
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${
                locationType === 'online' ? 'bg-green-500' :
                locationType === 'hybrid' ? 'bg-amber-500' : 'bg-blue-500'
              }`} />
              <span className="capitalize">{locationType}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
