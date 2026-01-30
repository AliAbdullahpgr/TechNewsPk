import { cn } from '@/lib/utils/cn'

interface CategoryBadgeProps {
  category: string | undefined
  size?: 'sm' | 'default'
}

const categoryConfig: Record<string, { label: string; className: string }> = {
  hackathon: {
    label: 'Hackathon',
    className: 'badge-hackathon',
  },
  event: {
    label: 'Event',
    className: 'badge-event',
  },
  scholarship: {
    label: 'Scholarship',
    className: 'badge-scholarship',
  },
  grant: {
    label: 'Grant',
    className: 'badge-grant',
  },
  conference: {
    label: 'Conference',
    className: 'badge-conference',
  },
  course: {
    label: 'Course',
    className: 'badge-course',
  },
}

export function CategoryBadge({ category, size = 'default' }: CategoryBadgeProps) {
  if (!category) return null

  const config = categoryConfig[category] || {
    label: category,
    className: 'bg-gray-100 text-gray-600',
  }

  return (
    <span
      className={cn(
        'badge',
        config.className,
        size === 'sm' && 'text-[10px] px-1.5 py-0.5'
      )}
    >
      {config.label}
    </span>
  )
}
