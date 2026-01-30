'use client'

import { useState } from 'react'
import { CATEGORIES } from '@/lib/sanity/types'

const categoryColors: Record<string, string> = {
  hackathon: 'border-accent-blue bg-accent-blue/5',
  event: 'border-accent-yellow bg-accent-yellow/5',
  scholarship: 'border-accent-green bg-accent-green/5',
  grant: 'border-purple-500 bg-purple-50',
  conference: 'border-accent-red bg-accent-red/5',
  course: 'border-blue-500 bg-blue-50',
}

export function SubscribeForm() {
  const [email, setEmail] = useState('')
  const [frequency, setFrequency] = useState<'weekly' | 'instant'>('weekly')
  const [preferences, setPreferences] = useState<string[]>(CATEGORIES.map(c => c.value))
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const togglePreference = (value: string) => {
    setPreferences(prev =>
      prev.includes(value)
        ? prev.filter(p => p !== value)
        : [...prev, value]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email) return

    setStatus('loading')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, preferences, frequency }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to subscribe')
      }

      setStatus('success')
      setMessage('You\'re subscribed! Check your inbox for a welcome email.')
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-2xl font-bold text-text-primary mb-2" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
          You're all set!
        </h2>
        <p className="text-text-secondary">{message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-4 py-3 border border-border rounded-md focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue bg-white text-text-primary"
          required
          disabled={status === 'loading'}
        />
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          How often would you like to hear from us?
        </label>
        <div className="flex gap-4">
          <label className={`flex items-center gap-2 cursor-pointer px-4 py-3 rounded-md border transition-all ${
            frequency === 'weekly'
              ? 'border-accent-blue bg-accent-blue/5'
              : 'border-border hover:border-accent-blue/50'
          }`}>
            <input
              type="radio"
              name="frequency"
              value="weekly"
              checked={frequency === 'weekly'}
              onChange={() => setFrequency('weekly')}
              className="w-4 h-4 text-accent-blue"
            />
            <span className="text-text-primary">Weekly Digest</span>
          </label>
          <label className={`flex items-center gap-2 cursor-pointer px-4 py-3 rounded-md border transition-all ${
            frequency === 'instant'
              ? 'border-accent-blue bg-accent-blue/5'
              : 'border-border hover:border-accent-blue/50'
          }`}>
            <input
              type="radio"
              name="frequency"
              value="instant"
              checked={frequency === 'instant'}
              onChange={() => setFrequency('instant')}
              className="w-4 h-4 text-accent-blue"
            />
            <span className="text-text-primary">Instant Alerts</span>
          </label>
        </div>
      </div>

      {/* Preferences */}
      <div>
        <label className="block text-sm font-medium text-text-primary mb-3">
          What types of opportunities interest you?
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {CATEGORIES.map((category) => (
            <label
              key={category.value}
              className={`flex items-center gap-2 p-3 rounded-md border cursor-pointer transition-all ${
                preferences.includes(category.value)
                  ? categoryColors[category.value] || 'border-primary bg-primary/5'
                  : 'border-border hover:border-gray-300'
              }`}
            >
              <input
                type="checkbox"
                checked={preferences.includes(category.value)}
                onChange={() => togglePreference(category.value)}
                className="w-4 h-4 text-accent-blue rounded"
              />
              <span className="text-sm text-text-primary">{category.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {status === 'error' && (
        <div className="p-4 bg-accent-red/10 border border-accent-red/20 text-accent-red rounded-md text-sm">
          {message}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading' || preferences.length === 0}
        className="w-full px-6 py-3 rounded-md font-semibold bg-accent-blue text-white hover:bg-accent-blue-dark transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
      </button>
    </form>
  )
}
