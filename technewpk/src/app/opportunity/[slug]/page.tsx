import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import { sanityFetch } from '@/lib/sanity/client'
import { opportunityBySlugQuery, relatedOpportunitiesQuery } from '@/lib/sanity/queries'
import { DeadlineCountdown } from '@/components/opportunity/DeadlineCountdown'
import { OpportunityCard } from '@/components/opportunity/OpportunityCard'
import { formatEventDate, isExpired } from '@/lib/utils/dates'
import type { Opportunity } from '@/lib/sanity/types'

interface PageProps {
  params: { slug: string }
}

async function getOpportunity(slug: string): Promise<Opportunity | null> {
  try {
    return await sanityFetch<Opportunity | null>({
      query: opportunityBySlugQuery,
      params: { slug },
    })
  } catch {
    return null
  }
}

async function getRelatedOpportunities(category: string, currentId: string): Promise<Opportunity[]> {
  try {
    return await sanityFetch<Opportunity[]>({
      query: relatedOpportunitiesQuery,
      params: { category, currentId },
    })
  } catch {
    return []
  }
}

const categoryStyles: Record<string, string> = {
  hackathon: 'bg-accent-blue text-white',
  event: 'bg-accent-yellow text-text-primary',
  scholarship: 'bg-accent-green text-white',
  grant: 'bg-purple-600 text-white',
  conference: 'bg-accent-red text-white',
  course: 'bg-blue-500 text-white',
}

const categoryLabels: Record<string, string> = {
  hackathon: 'Hackathon',
  event: 'Event',
  scholarship: 'Scholarship',
  grant: 'Grant',
  conference: 'Conference',
  course: 'Course',
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const opportunity = await getOpportunity(params.slug)

  if (!opportunity) {
    return {
      title: 'Opportunity Not Found',
    }
  }

  return {
    title: opportunity.title,
    description: opportunity.description,
    openGraph: {
      title: opportunity.title,
      description: opportunity.description,
      type: 'article',
      images: opportunity.imageUrl ? [opportunity.imageUrl] : [],
    },
  }
}

export default async function OpportunityPage({ params }: PageProps) {
  const opportunity = await getOpportunity(params.slug)

  if (!opportunity) {
    notFound()
  }

  const related = await getRelatedOpportunities(opportunity.category, opportunity._id)
  const expired = opportunity.deadline ? isExpired(opportunity.deadline) : false

  return (
    <div className="bg-bg-light min-h-screen">
      <div className="container-main py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-secondary mb-6">
          <Link href="/" className="hover:text-accent-blue transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href={`/${opportunity.category}s`} className="hover:text-accent-blue transition-colors capitalize">
            {opportunity.category}s
          </Link>
          <span className="mx-2">/</span>
          <span className="text-text-primary">{opportunity.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-md shadow-card overflow-hidden">
              {/* Cover Image */}
              {opportunity.imageUrl && (
                <div className="relative aspect-video bg-gray-100">
                  <Image
                    src={opportunity.imageUrl}
                    alt={opportunity.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="mb-6">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className={`category-badge ${categoryStyles[opportunity.category] || 'bg-gray-500 text-white'}`}>
                      {categoryLabels[opportunity.category] || opportunity.category}
                    </span>
                    {opportunity.isInternational && (
                      <span className="category-badge bg-accent-blue/10 text-accent-blue">International</span>
                    )}
                    {expired && (
                      <span className="category-badge bg-gray-200 text-gray-500">Expired</span>
                    )}
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-3" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                    {opportunity.title}
                  </h1>
                  {opportunity.organizer && (
                    <p className="text-text-secondary">by <span className="font-medium">{opportunity.organizer}</span></p>
                  )}
                </div>

                {/* Description */}
                <div className="prose prose-gray max-w-none mb-8">
                  <p className="text-lg text-text-secondary leading-relaxed">
                    {opportunity.description}
                  </p>

                  {opportunity.body && (
                    <div className="mt-6 text-text-primary">
                      <PortableText value={opportunity.body} />
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-border">
                  <a
                    href={opportunity.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center px-6 py-3 rounded-md font-semibold transition-all ${
                      expired
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-accent-blue text-white hover:bg-accent-blue-dark'
                    }`}
                  >
                    {expired ? 'Deadline Passed' : 'Apply / Register'}
                    {!expired && (
                      <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    )}
                  </a>
                  {opportunity.sourceLink && (
                    <a
                      href={opportunity.sourceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 rounded-md font-semibold border border-border text-text-primary hover:bg-bg-light transition-all"
                    >
                      View Source
                    </a>
                  )}
                </div>

                {/* Social Share */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-text-secondary mb-3">Share this opportunity</p>
                  <div className="social-share">
                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(opportunity.title)}&url=${encodeURIComponent(`https://technewpk.com/opportunity/${opportunity.slug?.current || params.slug}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-share-btn twitter"
                      aria-label="Share on Twitter"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                    </a>
                    <a
                      href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`https://technewpk.com/opportunity/${opportunity.slug?.current || params.slug}`)}&title=${encodeURIComponent(opportunity.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-share-btn linkedin"
                      aria-label="Share on LinkedIn"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(opportunity.title + ' - https://technewpk.com/opportunity/' + (opportunity.slug?.current || params.slug))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-share-btn whatsapp"
                      aria-label="Share on WhatsApp"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-md shadow-card p-6 sticky top-24 space-y-6">
              {/* Deadline */}
              <div>
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                  Deadline
                </h3>
                <div className="text-lg font-semibold text-text-primary">
                  <DeadlineCountdown
                    deadline={opportunity.deadline}
                    deadlineType={opportunity.deadlineType}
                  />
                </div>
                {opportunity.deadline && (
                  <p className="text-sm text-text-secondary mt-1">
                    {new Date(opportunity.deadline).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                )}
              </div>

              {/* Event Date */}
              {opportunity.eventDate && (
                <div className="pt-4 border-t border-border">
                  <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                    Event Date
                  </h3>
                  <p className="text-text-primary font-medium">
                    {formatEventDate(opportunity.eventDate, opportunity.eventEndDate)}
                  </p>
                </div>
              )}

              {/* Location */}
              <div className="pt-4 border-t border-border">
                <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                  Format
                </h3>
                <p className="text-text-primary capitalize font-medium">{opportunity.locationType}</p>
                {opportunity.city && opportunity.locationType !== 'online' && (
                  <p className="text-text-secondary capitalize">{opportunity.city}</p>
                )}
                {opportunity.venue && (
                  <p className="text-sm text-text-secondary">{opportunity.venue}</p>
                )}
              </div>

              {/* Eligibility */}
              {opportunity.eligibility && (
                <div className="pt-4 border-t border-border">
                  <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                    Eligibility
                  </h3>
                  <p className="text-text-secondary text-sm">{opportunity.eligibility}</p>
                </div>
              )}

              {/* Prizes */}
              {opportunity.prizes && (
                <div className="pt-4 border-t border-border">
                  <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                    Prizes / Benefits
                  </h3>
                  <p className="text-text-secondary text-sm">{opportunity.prizes}</p>
                </div>
              )}

              {/* Tags */}
              {opportunity.tags && opportunity.tags.length > 0 && (
                <div className="pt-4 border-t border-border">
                  <h3 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                    Tags
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {opportunity.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-bg-light text-text-secondary rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Opportunities */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-text-primary mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Related Opportunities
            </h2>
            <div className="article-grid">
              {related.map((opp) => (
                <OpportunityCard key={opp._id} opportunity={opp} variant="compact" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
