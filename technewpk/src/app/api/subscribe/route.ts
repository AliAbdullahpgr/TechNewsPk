import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const AUDIENCE_ID = process.env.RESEND_AUDIENCE_ID

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, preferences, frequency = 'weekly' } = body

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    // If Resend is configured, add to audience
    if (process.env.RESEND_API_KEY && AUDIENCE_ID) {
      try {
        await resend.contacts.create({
          audienceId: AUDIENCE_ID,
          email,
          unsubscribed: false,
        })

        // Send welcome email
        await resend.emails.send({
          from: 'TechNewPk <hello@technewpk.com>',
          to: email,
          subject: 'Welcome to TechNewPk!',
          html: getWelcomeEmailHtml(email, preferences, frequency),
        })
      } catch (resendError) {
        console.error('Resend error:', resendError)
        // Continue even if Resend fails - we can handle this gracefully
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed!',
    })
  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    )
  }
}

function getWelcomeEmailHtml(
  email: string,
  preferences?: string[],
  frequency?: string
): string {
  const preferencesText = preferences?.length
    ? preferences.join(', ')
    : 'All categories'

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Welcome to TechNewPk</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; border-bottom: 2px solid #18181B; padding-bottom: 20px; margin-bottom: 30px;">
          <h1 style="font-size: 28px; letter-spacing: 4px; margin: 0;">TECHNEWPK</h1>
          <p style="color: #666; font-size: 14px; margin: 8px 0 0;">Pakistan's Tech Opportunities, Daily</p>
        </div>

        <h2 style="color: #18181B;">Welcome to TechNewPk!</h2>

        <p>Thanks for subscribing! You're now part of Pakistan's tech community.</p>

        <p><strong>What you'll receive:</strong></p>
        <ul>
          <li>${frequency === 'weekly' ? 'Weekly digest every Thursday' : 'Instant alerts for new opportunities'}</li>
          <li>Hackathons, scholarships, events, grants, conferences, and courses</li>
          <li>Curated for the Pakistani tech community</li>
        </ul>

        <p><strong>Your preferences:</strong></p>
        <ul>
          <li>Categories: ${preferencesText}</li>
          <li>Frequency: ${frequency === 'weekly' ? 'Weekly Digest' : 'Instant Alerts'}</li>
        </ul>

        <div style="text-align: center; margin: 30px 0;">
          <a href="https://technewpk.com" style="background: #18181B; color: white; padding: 12px 24px; text-decoration: none; display: inline-block;">
            Browse Opportunities
          </a>
        </div>

        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">

        <p style="color: #666; font-size: 12px; text-align: center;">
          TechNewPk — Pakistan's Tech Opportunities, Daily<br>
          <a href="https://technewpk.com/unsubscribe?email=${encodeURIComponent(email)}" style="color: #666;">Unsubscribe</a>
        </p>
      </body>
    </html>
  `
}
