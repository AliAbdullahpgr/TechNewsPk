import Link from 'next/link'
import { OpportunityCard } from '@/components/opportunity/OpportunityCard'
import { InlineSubscribe } from '@/components/subscribe/InlineSubscribe'
import { sanityFetch } from '@/lib/sanity/client'
import { featuredOpportunitiesQuery, endingSoonQuery, allOpportunitiesQuery } from '@/lib/sanity/queries'
import type { Opportunity } from '@/lib/sanity/types'
import { CATEGORIES } from '@/lib/sanity/types'

export const revalidate = 60

async function getFeaturedOpportunities(): Promise<Opportunity[]> {
  try {
    return await sanityFetch<Opportunity[]>({
      query: featuredOpportunitiesQuery,
    })
  } catch {
    return []
  }
}

async function getAllOpportunities(): Promise<Opportunity[]> {
  try {
    return await sanityFetch<Opportunity[]>({
      query: allOpportunitiesQuery,
    })
  } catch {
    return []
  }
}

async function getEndingSoonOpportunities(): Promise<Opportunity[]> {
  try {
    const weekFromNow = new Date()
    weekFromNow.setDate(weekFromNow.getDate() + 7)
    return await sanityFetch<Opportunity[]>({
      query: endingSoonQuery,
      params: { weekFromNow: weekFromNow.toISOString() },
    })
  } catch {
    return []
  }
}

export default async function HomePage() {
  const [featured, allOpportunities, endingSoon] = await Promise.all([
    getFeaturedOpportunities(),
    getAllOpportunities(),
    getEndingSoonOpportunities(),
  ])

  const displayOpportunities = featured.length > 0 ? featured : allOpportunities.slice(0, 8)
  const [heroOpportunity, ...gridOpportunities] = displayOpportunities

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* 1. Hero / Masthead Section */}
      <section className=" bg-brand-red text-white py-12 md:py-16 border-b-4 border-black">
        <div className="container-main">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Pakistan's Tech <br />
              <span className="text-black bg-white px-2">Opportunities</span> Hub
            </h1>
            <p className="text-xl md:text-2xl font-bold bg-black inline-block text-white px-3 py-1 mb-8">
              Hackathons. Scholarships. Grants. Events.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#latest" className="btn bg-white text-black hover:bg-black hover:text-white border-2 border-white transition-colors">
                Browse Latest
              </Link>
              <Link href="/subscribe" className="btn bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-colors">
                Get Updates
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Urgent / Ending Soon (Ticker Style or Compact List) */}
      {endingSoon.length > 0 && (
        <section className="bg-brand-yellow border-b-4 border-black py-4">
          <div className="container-main flex flex-col md:flex-row items-start md:items-center gap-4">
            <span className="bg-black text-white px-3 py-1 text-sm font-bold uppercase animate-pulse">Ending Soon</span>
            <div className="flex-1 overflow-hidden">
              <div className="flex flex-col md:flex-row gap-6">
                {endingSoon.slice(0, 3).map(opp => (
                  <Link key={opp._id} href={`/opportunity/${opp.slug?.current}`} className="group flex items-center gap-2 text-sm font-bold text-black hover:underline">
                    <span className="text-red-700">⏰</span>
                    <span>{opp.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Main Content Grid */}
      <main id="latest" className="container-main py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Left Column: Main Feed */}
          <div className="flex-1">
            <div className="section-heading mb-8">
              Featured Stories
            </div>

            {heroOpportunity ? (
              <div className="mb-12">
                <OpportunityCard opportunity={heroOpportunity} variant="hero" />
              </div>
            ) : (
              <div className="p-12 border-2 border-dashed border-gray-300 text-center font-bold text-gray-400">
                No featured opportunities.
              </div>
            )}

            <div className="section-heading mb-8">
              Latest Updates
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {gridOpportunities.map((opp, idx) => (
                <OpportunityCard key={opp._id} opportunity={opp} variant="default" index={idx} />
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link href="/archive" className="btn btn-secondary w-full md:w-auto">
                View Archive
              </Link>
            </div>
          </div>

          {/* Right Column: Sidebar (Categories & Misc) */}
          <aside className="w-full lg:w-80 shrink-0 space-y-12">

            {/* Subscribe Box */}
            <div className="bg-gray-100 p-6 border-b-4 border-black">
              <h3 className="text-xl font-bold mb-4 uppercase">Newsletter</h3>
              <p className="text-sm text-gray-600 mb-4 font-medium">
                Get the top opportunities delivered to your inbox weekly.
              </p>
              <InlineSubscribe />
            </div>

            {/* Categories */}
            <div>
              <h3 className="section-heading mb-6">Categories</h3>
              <div className="flex flex-col gap-2">
                {CATEGORIES.map((cat) => (
                  <Link key={cat.value} href={`/${cat.slug}`} className="group flex items-center justify-between p-3 border border-gray-200 hover:bg-black hover:text-white transition-colors">
                    <span className="font-bold uppercase text-sm">{cat.name}</span>
                    <span className="text-xs font-mono group-hover:text-brand-yellow">→</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* About / Info */}
            <div className="bg-black text-white p-6">
              <h3 className="text-xl font-bold mb-4 uppercase text-brand-yellow">Why TechNewPk?</h3>
              <ul className="space-y-4 text-sm font-medium">
                <li className="flex gap-2">
                  <span className="text-brand-yellow">✓</span> Verified Opportunities
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-yellow">✓</span> Local & International
                </li>
                <li className="flex gap-2">
                  <span className="text-brand-yellow">✓</span> Always Free
                </li>
              </ul>
            </div>

          </aside>
        </div>
      </main>

      {/* 4. Footer CTA */}
      <section className="bg-gray-100 border-t border-gray-200 py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-black uppercase mb-6">Don't Miss Out</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 font-medium">
            Join thousands of Pakistani students and professionals who use TechNews pk to advance their careers.
          </p>
          <Link href="/subscribe" className="btn btn-primary text-lg px-10 py-4">
            Subscribe Now
          </Link>
        </div>
      </section>
    </div>
  )
}
