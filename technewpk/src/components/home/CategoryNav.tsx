import Link from 'next/link'

const categories = [
  {
    name: 'Hackathons',
    slug: 'hackathons',
    description: 'Coding competitions & buildathons',
    icon: '🏆',
    color: 'bg-accent-blue',
  },
  {
    name: 'Events',
    slug: 'events',
    description: 'Tech talks, workshops & meetups',
    icon: '🎤',
    color: 'bg-accent-yellow',
  },
  {
    name: 'Scholarships',
    slug: 'scholarships',
    description: 'Educational funding opportunities',
    icon: '🎓',
    color: 'bg-accent-green',
  },
  {
    name: 'Grants',
    slug: 'grants',
    description: 'Project & startup funding',
    icon: '💰',
    color: 'bg-purple-600',
  },
  {
    name: 'Conferences',
    slug: 'conferences',
    description: 'Tech conferences & summits',
    icon: '🌐',
    color: 'bg-accent-red',
  },
  {
    name: 'Courses',
    slug: 'courses',
    description: 'Free & discounted learning',
    icon: '📚',
    color: 'bg-blue-500',
  },
]

export function CategoryNav() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/${category.slug}`}
          className="group bg-white rounded-md shadow-card hover:shadow-card-hover transition-all hover:-translate-y-1 overflow-hidden"
        >
          <div className={`${category.color} h-2`} />
          <div className="p-5 text-center">
            <span className="text-3xl block mb-3">{category.icon}</span>
            <h3
              className="font-bold text-text-primary group-hover:text-accent-blue transition-colors"
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
            >
              {category.name}
            </h3>
            <p className="text-xs text-text-secondary mt-2">{category.description}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
