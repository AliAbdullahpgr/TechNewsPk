import { cn } from '@/lib/utils/cn'
import { formatDeadline, isUrgent } from '@/lib/utils/dates'

interface DeadlineCountdownProps {
  deadline: string | undefined
  deadlineType?: string
  size?: 'sm' | 'default'
  urgent?: boolean
}

export function DeadlineCountdown({
  deadline,
  deadlineType,
  size = 'default',
  urgent: forceUrgent,
}: DeadlineCountdownProps) {
  if (deadlineType === 'rolling') {
    return (
      <span className={cn(
        'text-gray-500',
        size === 'sm' ? 'text-xs' : 'text-sm'
      )}>
        Rolling
      </span>
    )
  }

  if (deadlineType === 'ongoing') {
    return (
      <span className={cn(
        'text-green-500',
        size === 'sm' ? 'text-xs' : 'text-sm'
      )}>
        Ongoing
      </span>
    )
  }

  if (!deadline) {
    return (
      <span className={cn(
        'text-gray-400',
        size === 'sm' ? 'text-xs' : 'text-sm'
      )}>
        No deadline
      </span>
    )
  }

  const isDeadlineUrgent = forceUrgent || isUrgent(deadline)
  const formattedDeadline = formatDeadline(deadline)

  return (
    <span
      className={cn(
        'font-mono',
        size === 'sm' ? 'text-xs' : 'text-sm',
        isDeadlineUrgent ? 'text-red-500 font-medium' : 'text-gray-500'
      )}
    >
      {formattedDeadline}
    </span>
  )
}
