import Link from 'next/link'

const categories = [
  {
    name: 'Hackathons',
    slug: 'hackathons',
    description: 'Coding competitions & buildathons',
    color: 'bg-accent-tech',
  },
  {
    name: 'Events',
    slug: 'events',
    description: 'Tech talks, workshops & meetups',
    color: 'bg-accent-videos',
  },
  {
    name: 'Scholarships',
    slug: 'scholarships',
    description: 'Educational funding opportunities',
    color: 'bg-accent-pakistan',
  },
  {
    name: 'Grants',
    slug: 'grants',
    description: 'Project & startup funding',
    color: 'bg-accent-business',
  },
  {
    name: 'Conferences',
    slug: 'conferences',
    description: 'Tech conferences & summits',
    color: 'bg-accent-world',
  },
  {
    name: 'Courses',
    slug: 'courses',
    description: 'Free & discounted learning',
    color: 'bg-accent-special',
  },
]

export function CategoryNav() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/${category.slug}`}
          className="group block bg-white border-2 border-black hover:bg-black hover:text-white transition-colors"
        >
          <div className={`${category.color} h-2 w-full`} />
          <div className="p-4 text-center">
            <h3
              className="font-black text-lg uppercase mb-1"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              {category.name}
            </h3>
            <p className="text-xs font-medium opacity-70">{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
