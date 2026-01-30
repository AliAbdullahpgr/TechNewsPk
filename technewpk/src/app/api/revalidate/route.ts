import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const secret = request.nextUrl.searchParams.get('secret')

    // Verify secret
    if (secret !== process.env.SANITY_REVALIDATE_SECRET) {
      return NextResponse.json(
        { message: 'Invalid secret' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { _type, slug, category } = body

    if (_type === 'opportunity') {
      // Revalidate the specific opportunity page
      if (slug?.current) {
        revalidatePath(`/opportunity/${slug.current}`)
      }

      // Revalidate the category page
      if (category) {
        const categorySlug = getCategorySlug(category)
        if (categorySlug) {
          revalidatePath(`/${categorySlug}`)
        }
      }

      // Always revalidate homepage
      revalidatePath('/')

      // Revalidate archive
      revalidatePath('/archive')
    }

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
    })
  } catch (error) {
    console.error('Revalidation error:', error)
    return NextResponse.json(
      { message: 'Error revalidating' },
      { status: 500 }
    )
  }
}

function getCategorySlug(category: string): string | null {
  const categoryMap: Record<string, string> = {
    hackathon: 'hackathons',
    event: 'events',
    scholarship: 'scholarships',
    grant: 'grants',
    conference: 'conferences',
    course: 'courses',
  }
  return categoryMap[category] || null
}
