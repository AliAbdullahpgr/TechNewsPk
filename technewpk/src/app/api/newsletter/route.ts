import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { sanityFetch } from '@/lib/sanity/client'
import { recentOpportunitiesQuery } from '@/lib/sanity/queries'
import type { Opportunity } from '@/lib/sanity/types'

const resend = new Resend(process.env.RESEND_API_KEY)
const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID

// This endpoint can be triggered by a cron job or manually
export async function POST(request: Request) {
  try {
    // Verify authorization (simple bearer token check)
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${process.env.SANITY_REVALIDATE_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get opportunities from the last 7 days
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)

    const opportunities = await sanityFetch<Opportunity[]>({
      query: recentOpportunitiesQuery,
      params: { since: oneWeekAgo.toISOString() },
    })

    if (opportunities.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No new opportunities to send',
      })
    }

    // Generate newsletter HTML
    const newsletterHtml = generateNewsletterHtml(opportunities)

    // Send via Resend broadcast (if configured)
    if (process.env.RESEND_API_KEY && AUDIENCE_ID) {
      await resend.broadcasts.send({
        from: 'TechNewPk <hello@technewpk.com>',
        audienceId: AUDIENCE_ID,
        subject: `TechNewPk Weekly — ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
        html: newsletterHtml,
      })
    }

    return NextResponse.json({
      success: true,
      opportunitiesCount: opportunities.length,
      sentAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Newsletter error:', error)
    return NextResponse.json(
      { error: 'Failed to send newsletter' },
      { status: 500 }
    )
  }
}

function generateNewsletterHtml(opportunities: Opportunity[]): string {
  // Group by category
  const grouped = opportunities.reduce((acc, opp) => {
    const cat = opp.category || 'other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(opp)
    return acc
  }, {} as Record<string, Opportunity[]>)

  const categoryLabels: Record<string, string> = {
    hackathon: 'Hackathons',
    event: 'Events',
    scholarship: 'Scholarships',
    grant: 'Grants',
    conference: 'Conferences',
    course: 'Courses',
  }

  const categoryEmojis: Record<string, string> = {
    hackathon: '🏆',
    event: '🎤',
    scholarship: '🎓',
    grant: '💰',
    conference: '🌐',
    course: '📚',
  }

  let sectionsHtml = ''
  for (const [category, opps] of Object.entries(grouped)) {
    sectionsHtml += `
      <h2 style="font-size: 18px; color: #18181B; margin: 30px 0 15px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
        ${categoryEmojis[category] || '📌'} ${categoryLabels[category] || category}
      </h2>
      <ul style="list-style: none; padding: 0; margin: 0;">
        ${opps.map(opp => `
          <li style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #f5f5f5;">
            <a href="https://technewpk.com/opportunity/${opp.slug?.current}" style="font-weight: 600; color: #18181B; text-decoration: none;">
              ${opp.title}
            </a>
            <p style="color: #666; font-size: 14px; margin: 5px 0 0;">${opp.description}</p>
            ${opp.deadline ? `<p style="color: #EF4444; font-size: 12px; margin: 5px 0 0;">Deadline: ${new Date(opp.deadline).toLocaleDateString()}</p>` : ''}
          </li>
        `).join('')}
      </ul>
    `
  }

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>TechNewPk Weekly</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; border-bottom: 2px solid #18181B; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="font-size: 28px; letter-spacing: 4px; margin: 0;">TECHNEWPK</h1>
          <p style="color: #666; font-size: 14px; margin: 8px 0 0;">Pakistan's Tech Opportunities, Daily</p>
          <p style="color: #999; font-size: 12px; margin: 5px 0 0;">${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
        </div>

        <h1 style="font-size: 24px; color: #18181B; text-align: center; margin-bottom: 30px;">
          This Week in Pakistan Tech
        </h1>

        ${sectionsHtml}

        <div style="text-align: center; margin: 40px 0;">
          <a href="https://technewpk.com" style="background: #18181B; color: white; padding: 12px 24px; text-decoration: none; display: inline-block;">
            Browse All Opportunities
          </a>
        </div>

        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">

        <p style="color: #666; font-size: 12px; text-align: center;">
          TechNewPk — Pakistan's Tech Opportunities, Daily<br>
          <a href="https://technewpk.com/unsubscribe" style="color: #666;">Unsubscribe</a>
        </p>
      </body>
    </html>
  `
}
