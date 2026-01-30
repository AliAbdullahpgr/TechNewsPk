import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about TechNewPk - Pakistan\'s tech opportunities platform.',
}

export default function AboutPage() {
  return (
    <div className="bg-bg-light min-h-screen py-10">
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              About TechNewPk
            </h1>
            <p className="text-xl text-text-secondary">
              Pakistan's Tech Opportunities, Daily
            </p>
          </div>

          {/* Mission */}
          <section className="bg-white rounded-md shadow-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Our Mission</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Pakistan's tech community lacks a centralized, reliable source for opportunities.
              Information about hackathons, scholarships, events, and grants is scattered across
              LinkedIn posts, WhatsApp groups, Discord servers, and university notice boards.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Students and early-career professionals miss opportunities simply because they
              didn't hear about them in time. TechNewPk exists to change that.
            </p>
          </section>

          {/* What We Do */}
          <section className="bg-white rounded-md shadow-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>What We Do</h2>
            <p className="text-text-secondary leading-relaxed mb-6">
              We curate and verify tech opportunities from across Pakistan and internationally,
              presenting them in a clean, scannable format. We cover:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { icon: '🏆', label: 'Hackathons', color: 'bg-accent-blue/10 border-accent-blue' },
                { icon: '🎤', label: 'Events & Meetups', color: 'bg-accent-yellow/10 border-accent-yellow' },
                { icon: '🎓', label: 'Scholarships', color: 'bg-accent-green/10 border-accent-green' },
                { icon: '💰', label: 'Grants & Funding', color: 'bg-purple-100 border-purple-500' },
                { icon: '🌐', label: 'Conferences', color: 'bg-accent-red/10 border-accent-red' },
                { icon: '📚', label: 'Courses', color: 'bg-blue-100 border-blue-500' },
              ].map((item) => (
                <div key={item.label} className={`text-center p-4 rounded-md border-t-4 ${item.color}`}>
                  <span className="text-2xl block mb-2">{item.icon}</span>
                  <span className="text-sm font-medium text-text-primary">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Quality Standards */}
          <section className="bg-white rounded-md shadow-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Quality Standards</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Every opportunity we list is verified and must include:
            </p>
            <ul className="space-y-3 text-text-secondary">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-accent-green/20 text-accent-green flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Verified source link</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-accent-green/20 text-accent-green flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Clear deadline or status</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-accent-green/20 text-accent-green flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Eligibility requirements</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-accent-green/20 text-accent-green flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Location/format information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-accent-green/20 text-accent-green flex items-center justify-center text-xs flex-shrink-0 mt-0.5">✓</span>
                <span>Accurate description</span>
              </li>
            </ul>
          </section>

          {/* Submit Opportunity */}
          <section className="bg-white rounded-md shadow-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Submit an Opportunity</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Know of an opportunity we should feature? We'd love to hear from you.
              Send us the details and we'll review it for inclusion.
            </p>
            <a
              href="mailto:hello@technewpk.com?subject=Opportunity Submission"
              className="inline-flex items-center px-6 py-3 rounded-md font-semibold border border-border text-text-primary hover:bg-bg-light transition-all"
            >
              Submit via Email
            </a>
          </section>

          {/* Contact */}
          <section className="bg-white rounded-md shadow-card p-8 mb-8">
            <h2 className="text-2xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>Get in Touch</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Have questions, feedback, or suggestions? We'd love to hear from you.
            </p>
            <div className="space-y-3 text-text-secondary">
              <p className="flex items-center gap-2">
                <span className="font-semibold text-text-primary">Email:</span>
                <a href="mailto:hello@technewpk.com" className="text-accent-blue hover:underline">
                  hello@technewpk.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-text-primary">Twitter:</span>
                <a
                  href="https://twitter.com/technewpk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-blue hover:underline"
                >
                  @technewpk
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span className="font-semibold text-text-primary">LinkedIn:</span>
                <a
                  href="https://linkedin.com/company/technewpk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-blue hover:underline"
                >
                  TechNewPk
                </a>
              </p>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center p-8 bg-primary rounded-md">
            <h2 className="text-2xl font-bold text-white mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Ready to explore opportunities?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 rounded-md font-semibold bg-white text-primary hover:bg-gray-100 transition-all"
              >
                Browse Opportunities
              </Link>
              <Link
                href="/subscribe"
                className="inline-flex items-center px-6 py-3 rounded-md font-semibold bg-accent-green text-white hover:bg-accent-green/90 transition-all"
              >
                Subscribe
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
