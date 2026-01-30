import Link from 'next/link'
import { OpportunityCard } from '@/components/opportunity/OpportunityCard'
import { CategoryNav } from '@/components/home/CategoryNav'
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

function getDeadlineText(deadline: string | undefined): string {
  if (!deadline) return 'No deadline'
  const deadlineDate = new Date(deadline)
  const now = new Date()
  const diffMs = deadlineDate.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays < 0) return 'Expired'
  if (diffDays === 0) return 'Today!'
  if (diffDays === 1) return '1 day left'
  return `${diffDays} days left`
}

const categoryIcons: Record<string, string> = {
  hackathon: '🏆',
  event: '🎤',
  scholarship: '🎓',
  grant: '💰',
  conference: '🌐',
  course: '📚',
}

const categoryGradients: Record<string, string> = {
  hackathon: 'from-blue-500 to-cyan-400',
  event: 'from-amber-400 to-orange-400',
  scholarship: 'from-emerald-500 to-teal-400',
  grant: 'from-purple-500 to-violet-400',
  conference: 'from-red-500 to-rose-400',
  course: 'from-blue-600 to-indigo-500',
}

export default async function HomePage() {
  const [featured, allOpportunities, endingSoon] = await Promise.all([
    getFeaturedOpportunities(),
    getAllOpportunities(),
    getEndingSoonOpportunities(),
  ])

  const displayOpportunities = featured.length > 0 ? featured : allOpportunities.slice(0, 8)
  const [heroOpportunity, ...gridOpportunities] = displayOpportunities

  // Count opportunities by category
  const categoryCounts = allOpportunities.reduce((acc, opp) => {
    acc[opp.category] = (acc[opp.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />
          {/* Grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>

        <div className="relative container-main py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-gray-200">{allOpportunities.length}+ Active Opportunities</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Pakistan's Tech
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Opportunities Hub
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Discover hackathons, scholarships, events, and grants. Never miss an opportunity that could change your career.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#opportunities"
                className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                Explore Opportunities
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 hover:-translate-y-1 transition-all duration-300"
              >
                Subscribe for Updates
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-4xl mx-auto">
            {[
              { label: 'Hackathons', count: categoryCounts.hackathon || 0, gradient: 'from-blue-500 to-cyan-400' },
              { label: 'Scholarships', count: categoryCounts.scholarship || 0, gradient: 'from-emerald-500 to-teal-400' },
              { label: 'Events', count: categoryCounts.event || 0, gradient: 'from-amber-400 to-orange-400' },
              { label: 'Grants', count: categoryCounts.grant || 0, gradient: 'from-purple-500 to-violet-400' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
                <div className={`text-3xl md:text-4xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`}>
                  {stat.count}
                </div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f8fafc"/>
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <main id="opportunities" className="bg-bg-light py-12">
        <div className="container-main">
          {/* Featured Opportunities */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                  Featured Opportunities
                </h2>
                <p className="text-gray-500 mt-1">Hand-picked opportunities you shouldn't miss</p>
              </div>
              <Link
                href="/archive"
                className="hidden md:inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                View all
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {heroOpportunity ? (
              <div className="space-y-8">
                {/* Hero Article */}
                <OpportunityCard opportunity={heroOpportunity} variant="hero" />

                {/* Article Grid */}
                {gridOpportunities.length > 0 && (
                  <div className="article-grid">
                    {gridOpportunities.slice(0, 6).map((opportunity, index) => (
                      <OpportunityCard
                        key={opportunity._id}
                        opportunity={opportunity}
                        index={index}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl shadow-md">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Opportunities Yet</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  We're curating the best tech opportunities in Pakistan. Check back soon!
                </p>
              </div>
            )}
          </section>

          {/* Ending Soon Section */}
          {endingSoon.length > 0 && (
            <section className="mb-16">
              <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-8 border border-red-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
                    <span className="text-xl">⏰</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                      Ending Soon
                    </h2>
                    <p className="text-sm text-gray-500">Don't miss these deadlines!</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {endingSoon.slice(0, 4).map((opportunity) => (
                    <Link
                      key={opportunity._id}
                      href={`/opportunity/${opportunity.slug?.current}`}
                      className="group flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                    >
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${categoryGradients[opportunity.category] || 'from-gray-400 to-gray-500'} flex items-center justify-center flex-shrink-0`}>
                        <span className="text-2xl">{categoryIcons[opportunity.category] || '📋'}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors truncate" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                          {opportunity.title}
                        </h3>
                        <p className="text-sm text-gray-500 truncate">{opportunity.organizer}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">
                          {getDeadlineText(opportunity.deadline)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Browse by Category */}
          <section className="mb-16">
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                Browse by Category
              </h2>
              <p className="text-gray-500 mt-1">Find opportunities that match your interests</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.value}
                  href={`/${category.slug}`}
                  className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${categoryGradients[category.value]} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${categoryGradients[category.value]} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <span className="text-2xl">{categoryIcons[category.value]}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 group-hover:text-white transition-colors" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors mt-1">
                      {categoryCounts[category.value] || 0} opportunities
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Why TechNewPk */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
                    Why TechNewPk?
                  </h2>
                  <p className="text-gray-600 mb-8">
                    We curate and verify tech opportunities from across Pakistan and internationally, so you never miss what matters.
                  </p>

                  <div className="space-y-6">
                    {[
                      { icon: '✅', title: 'Verified Opportunities', desc: 'Every listing is verified for authenticity' },
                      { icon: '🔔', title: 'Timely Updates', desc: 'Get notified before deadlines pass' },
                      { icon: '🎯', title: 'Personalized', desc: 'Filter by category, city, and format' },
                      { icon: '🆓', title: 'Always Free', desc: 'No hidden costs, ever' },
                    ].map((item) => (
                      <div key={item.title} className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-xl">{item.icon}</span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{item.title}</h3>
                          <p className="text-sm text-gray-500">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative bg-gradient-to-br from-blue-500 to-cyan-500 p-8 md:p-12 flex items-center justify-center">
                  {/* Decorative elements */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                    <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl" />
                  </div>

                  <div className="relative text-center text-white">
                    <div className="text-6xl mb-4">🚀</div>
                    <h3 className="text-2xl font-bold mb-2">Join 5000+ Students</h3>
                    <p className="text-white/80 mb-6">Who discovered their next opportunity here</p>
                    <Link
                      href="/subscribe"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-blue-600 font-semibold hover:bg-gray-100 transition-colors"
                    >
                      Get Weekly Updates
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Subscribe CTA */}
      <section className="relative py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative container-main">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-6">
              📬 Weekly Newsletter
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Never Miss an Opportunity
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              Get the best tech opportunities delivered to your inbox every Thursday. Join 5,000+ subscribers.
            </p>
            <InlineSubscribe />
            <p className="text-sm text-gray-400 mt-4">
              No spam, unsubscribe anytime. We respect your inbox.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
