import { Metadata } from 'next'
import { SubscribeForm } from '@/components/subscribe/SubscribeForm'

export const metadata: Metadata = {
  title: 'Subscribe',
  description: 'Subscribe to TechNewPk and get the best tech opportunities delivered to your inbox.',
}

export default function SubscribePage() {
  return (
    <div className="bg-bg-light min-h-screen py-10">
      <div className="container-main">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-text-primary mb-4" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
              Never Miss an Opportunity
            </h1>
            <p className="text-xl text-text-secondary">
              Get curated tech opportunities delivered to your inbox.
              Hackathons, scholarships, events, and more.
            </p>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-md shadow-card p-6 text-center border-t-4 border-accent-blue">
              <div className="text-3xl mb-3">📬</div>
              <h3 className="font-semibold text-text-primary mb-2">Weekly Digest</h3>
              <p className="text-sm text-text-secondary">
                Get a summary of the best opportunities every Thursday
              </p>
            </div>
            <div className="bg-white rounded-md shadow-card p-6 text-center border-t-4 border-accent-green">
              <div className="text-3xl mb-3">🎯</div>
              <h3 className="font-semibold text-text-primary mb-2">Personalized</h3>
              <p className="text-sm text-text-secondary">
                Choose the categories that matter most to you
              </p>
            </div>
            <div className="bg-white rounded-md shadow-card p-6 text-center border-t-4 border-accent-yellow">
              <div className="text-3xl mb-3">✅</div>
              <h3 className="font-semibold text-text-primary mb-2">Verified</h3>
              <p className="text-sm text-text-secondary">
                Every opportunity is verified before we share it
              </p>
            </div>
          </div>

          {/* Subscribe Form */}
          <div className="bg-white rounded-md shadow-card p-8">
            <SubscribeForm />
          </div>

          {/* Privacy Note */}
          <div className="mt-8 text-center text-sm text-text-secondary">
            <p>
              We respect your privacy. Unsubscribe anytime with one click.
              <br />
              No spam, just opportunities.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
