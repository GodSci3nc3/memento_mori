/**
 * Core date calculations for the Memento Mori app.
 * All calculations are based on the user's birth date and life expectancy.
 */

export const MS_PER_DAY = 1000 * 60 * 60 * 24
export const MS_PER_WEEK = MS_PER_DAY * 7
export const WEEKS_PER_YEAR = 52

/**
 * Returns today at midnight (local time) to avoid timezone drift
 */
export function today() {
  const d = new Date()
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

/**
 * Parses a "YYYY-MM-DD" string into a local-time Date.
 */
export function parseDateString(str) {
  if (!str) return null
  const [y, m, d] = str.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

/**
 * Floor-divide: how many complete periods have elapsed.
 */
function floorDiv(ms, period) {
  return Math.floor(ms / period)
}

/**
 * Returns all computed life stats given a birth date and life expectancy in years.
 */
export function computeStats(birthDate, lifeExpectancyYears) {
  const now = today()
  const birth = new Date(birthDate)

  const totalDays = Math.round(lifeExpectancyYears * 365.25)
  const totalWeeks = Math.floor(lifeExpectancyYears * WEEKS_PER_YEAR)
  const totalYears = lifeExpectancyYears

  const msLived = now - birth
  const msTotal = totalDays * MS_PER_DAY

  const daysLived = Math.max(0, floorDiv(msLived, MS_PER_DAY))
  const weeksLived = Math.max(0, floorDiv(msLived, MS_PER_WEEK))
  const yearsLived = parseFloat((daysLived / 365.25).toFixed(2))

  const daysRemaining = Math.max(0, totalDays - daysLived)
  const weeksRemaining = Math.max(0, totalWeeks - weeksLived)
  const yearsRemaining = parseFloat(Math.max(0, lifeExpectancyYears - yearsLived).toFixed(2))

  const percentLived = parseFloat(
    Math.min(100, Math.max(0, (msLived / msTotal) * 100)).toFixed(1)
  )

  // Current year index (0-based) and week within that year
  const currentYearIndex = Math.floor(weeksLived / WEEKS_PER_YEAR)
  const currentWeekInYear = weeksLived % WEEKS_PER_YEAR

  // Current day within year
  const msIntoCurrentYear = msLived - currentYearIndex * 365.25 * MS_PER_DAY
  const currentDayInYear = Math.floor(msIntoCurrentYear / MS_PER_DAY)

  return {
    totalDays,
    totalWeeks,
    totalYears,
    daysLived,
    weeksLived,
    yearsLived,
    daysRemaining,
    weeksRemaining,
    yearsRemaining,
    percentLived,
    currentYearIndex,
    currentWeekInYear,
    currentDayInYear,
  }
}

/**
 * Format a number with thousand separators (no library dependency).
 */
export function formatNumber(n) {
  return n.toLocaleString('en-US')
}

/**
 * Returns the ordinal suffix for a number: 1 -> "1st", 2 -> "2nd", etc.
 */
export function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return n + (s[(v - 20) % 10] || s[v] || s[0])
}
