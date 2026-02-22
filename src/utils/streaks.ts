/**
 * Normalize a date to YYYY-MM-DD in local timezone for comparison
 */
function toLocalDateString(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Get today's date string in user's local timezone
 */
export function getTodayString(): string {
  return toLocalDateString(new Date())
}

/**
 * Calculate streak: consecutive days (going backward from today) with at least one completion.
 * Returns 0 if today has no completion.
 * Uses local timezone for "today".
 */
export function calculateStreak(completionDates: Date[]): number {
  if (completionDates.length === 0) return 0

  const uniqueDates = new Set(completionDates.map((d) => toLocalDateString(d)))
  const today = getTodayString()

  if (!uniqueDates.has(today)) return 0

  let streak = 0
  const checkDate = new Date()

  while (true) {
    const dateStr = toLocalDateString(checkDate)
    if (!uniqueDates.has(dateStr)) break
    streak++
    checkDate.setDate(checkDate.getDate() - 1)
  }

  return streak
}

/**
 * Get completion dates for the last N days (for display)
 * Uses local timezone.
 */
export function getRecentCompletionDates(
  completionDates: Date[],
  days: number = 14
): { date: string; completed: boolean }[] {
  const uniqueDates = new Set(completionDates.map((d) => toLocalDateString(d)))
  const result: { date: string; completed: boolean }[] = []

  for (let i = 0; i < days; i++) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = toLocalDateString(d)
    result.push({
      date: dateStr,
      completed: uniqueDates.has(dateStr)
    })
  }

  return result
}
