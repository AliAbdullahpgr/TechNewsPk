/**
 * Date formatting utilities for deadline display
 */

export function formatDeadline(deadline: string): string {
  const deadlineDate = new Date(deadline)
  const now = new Date()
  const diffMs = deadlineDate.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 0) {
    return 'Expired'
  }

  if (diffDays === 0) {
    return 'Today'
  }

  if (diffDays === 1) {
    return '1 day left'
  }

  if (diffDays <= 7) {
    return `${diffDays} days left`
  }

  if (diffDays <= 30) {
    const weeks = Math.ceil(diffDays / 7)
    return `${weeks} week${weeks > 1 ? 's' : ''} left`
  }

  // For dates more than a month away, show the date
  return deadlineDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function isUrgent(deadline: string): boolean {
  const deadlineDate = new Date(deadline)
  const now = new Date()
  const diffMs = deadlineDate.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
  return diffDays >= 0 && diffDays <= 7
}

export function isExpired(deadline: string): boolean {
  const deadlineDate = new Date(deadline)
  const now = new Date()
  return deadlineDate < now
}

export function formatEventDate(startDate: string, endDate?: string): string {
  const start = new Date(startDate)
  const options: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }

  if (!endDate) {
    return start.toLocaleDateString('en-US', options)
  }

  const end = new Date(endDate)

  // Same day
  if (start.toDateString() === end.toDateString()) {
    return start.toLocaleDateString('en-US', options)
  }

  // Same month
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.getDate()}, ${end.getFullYear()}`
  }

  // Different months
  return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', options)}`
}
