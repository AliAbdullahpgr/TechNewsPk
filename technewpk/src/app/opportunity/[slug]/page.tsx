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
  hackathon: 'bg-accent-tech text-white',
  event: 'bg-accent-videos text-black',
  scholarship: 'bg-accent-pakistan text-white',
  grant: 'bg-accent-business text-white',
  conference: 'bg-accent-world text-white',
  course: 'bg-accent-special text-white',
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
    <div className="bg-white min-h-screen">
      <div className="container-main py-8">
        {/* Breadcrumb - Simple Text */}
        <nav className="text-xs uppercase font-bold text-gray-400 mb-8 border-b border-gray-200 pb-4">
          <Link href="/" className="hover:text-black">Home</Link>
          <span className="mx-2">/</span>
          <Link href={`/${opportunity.category}s`} className="hover:text-black capitalize">
            {opportunity.category}s
          </Link>
          <span className="mx-2">/</span>
          <span className="text-black">{opportunity.title}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <article>
              {/* Header */}
              <header className="mb-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className={`px-3 py-1 text-xs font-bold uppercase ${categoryStyles[opportunity.category] || 'bg-black text-white'}`}>
                    {opportunity.category}
                  </span>
                  {opportunity.isInternational && (
                    <span className="px-3 py-1 text-xs font-bold uppercase bg-blue-100 text-blue-800">International</span>
                  )}
                  {expired && (
                    <span className="px-3 py-1 text-xs font-bold uppercase bg-gray-200 text-gray-500">Expired</span>
                  )}
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-black mb-4 leading-tight" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  {opportunity.title}
                </h1>
                {opportunity.organizer && (
                  <p className="text-lg text-gray-600 border-l-4 border-brand-yellow pl-4">
                    Organized by <span className="font-bold text-black">{opportunity.organizer}</span>
                  </p>
                )}
              </header>

              {/* Cover Image */}
              {opportunity.imageUrl && (
                <div className="relative aspect-video bg-gray-100 mb-8 border-2 border-black">
                  <Image
                    src={opportunity.imageUrl}
                    alt={opportunity.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}

              {/* Body Content */}
              <div className="prose prose-lg prose-gray max-w-none mb-12">
                <p className="text-xl font-medium text-gray-800 leading-relaxed mb-6">
                  {opportunity.description}
                </p>

                {opportunity.body && (
                  <div className="text-gray-900">
                    <PortableText value={opportunity.body} />
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 py-8 border-y-2 border-black mb-12 bg-gray-50 p-6">
                <a
                  href={opportunity.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 text-center py-4 px-8 font-black uppercase tracking-wider text-sm transition-colors border-2 ${expired
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed border-transparent'
                      : 'bg-brand-red text-white border-brand-red hover:bg-black hover:border-black'
                    }`}
                >
                  {expired ? 'Deadline Passed' : 'Apply Now'}
                </a>
                {opportunity.sourceLink && (
                  <a
                    href={opportunity.sourceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-4 px-8 font-black uppercase tracking-wider text-sm bg-transparent text-black border-2 border-black hover:bg-black hover:text-white transition-colors"
                  >
                    View Source
                  </a>
                )}
              </div>

              {/* Social Share */}
              <div className="mb-12">
                <h4 className="text-sm font-bold uppercase mb-4 text-gray-500">Share Story</h4>
                <div className="flex gap-2">
                  {/* Placeholder share buttons since we removed the SVG block for brevity, can re-add if needed or use simple links */}
                  <a href="#" className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors">TW</a>
                  <a href="#" className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors">FB</a>
                  <a href="#" className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white hover:border-black transition-colors">LI</a>
                </div>
              </div>

            </article>
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 shrink-0">
            <div className="sticky top-24 space-y-8">

              {/* Info Box */}
              <div className="border-2 border-black p-6 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="section-heading mb-6">Details</h3>

                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-bold text-gray-400 uppercase">Deadline</div>
                    <div className="text-xl font-bold">
                      <DeadlineCountdown deadline={opportunity.deadline} deadlineType={opportunity.deadlineType} />
                    </div>
                    <div className="text-sm border-b border-gray-200 pb-2 mb-2">
                      {opportunity.deadline && new Date(opportunity.deadline).toLocaleDateString()}
                    </div>
                  </div>

                  {opportunity.locationType && (
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase">Location</div>
                      <div className="font-bold capitalize">{opportunity.locationType}</div>
                      <div className="text-sm text-gray-600">{opportunity.city || opportunity.venue}</div>
                    </div>
                  )}

                  {opportunity.eligibility && (
                    <div>
                      <div className="text-xs font-bold text-gray-400 uppercase">Eligibility</div>
                      <div className="text-sm leading-tight">{opportunity.eligibility}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Keywords */}
              {opportunity.tags && (
                <div>
                  <h4 className="text-sm font-bold uppercase mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {opportunity.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-xs font-bold text-gray-600 uppercase border border-gray-200">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </aside>
        </div>

        {/* Related Opportunities */}
        {related.length > 0 && (
          <div className="mt-20 border-t-4 border-black pt-12">
            <h2 className="text-3xl font-black mb-8 uppercase">Read Next</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((opp) => (
                <OpportunityCard key={opp._id} opportunity={opp} variant="default" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
