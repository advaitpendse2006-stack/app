import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { calculateStreak, getRecentCompletionDates } from '../utils/streaks'
import { Layout } from '../components/Layout'

interface CompletionRecord {
  completed_at: string
}

export function Progress() {
  const { user } = useAuth()
  const [streak, setStreak] = useState(0)
  const [recentDays, setRecentDays] = useState<{ date: string; completed: boolean }[]>([])
  const [weeklyRate, setWeeklyRate] = useState<{ completed: number; total: number } | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProgress() {
      if (!user) return

      const { data, error } = await supabase
        .from('goal_completions')
        .select('completed_at')
        .eq('user_id', user.id)

      if (error) {
        setLoading(false)
        return
      }

      const completionDates = (data as CompletionRecord[]).map(
        (r) => new Date(r.completed_at)
      )

      setStreak(calculateStreak(completionDates))
      setRecentDays(getRecentCompletionDates(completionDates, 14))

      const last7 = getRecentCompletionDates(completionDates, 7)
      const completedThisWeek = last7.filter((d) => d.completed).length
      setWeeklyRate({ completed: completedThisWeek, total: 7 })

      setLoading(false)
    }

    fetchProgress()
  }, [user])

  if (loading) {
    return (
      <Layout>
        <div className="max-w-xl mx-auto text-center py-12 text-slate-500">
          Loading progress...
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-semibold text-slate-800">Progress</h1>
          <Link
            to="/"
            className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Back to goals
          </Link>
        </header>

        <div className="space-y-8">
          <div className="p-6 rounded-lg border border-slate-200 bg-white">
            <h2 className="text-sm font-medium text-slate-500 mb-1">Current streak</h2>
            <p className="text-3xl font-semibold text-slate-800">
              {streak} {streak === 1 ? 'day' : 'days'}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {streak === 0
                ? 'Complete a goal today to start your streak!'
                : 'Keep it up!'}
            </p>
          </div>

          {weeklyRate && (
            <div className="p-6 rounded-lg border border-slate-200 bg-white">
              <h2 className="text-sm font-medium text-slate-500 mb-1">This week</h2>
              <p className="text-2xl font-semibold text-slate-800">
                {weeklyRate.completed}/{weeklyRate.total} days
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Days with at least one completed goal
              </p>
            </div>
          )}

          <div className="p-6 rounded-lg border border-slate-200 bg-white">
            <h2 className="text-sm font-medium text-slate-500 mb-4">Last 14 days</h2>
            <div className="flex flex-wrap gap-2">
              {recentDays.map(({ date, completed }) => (
                <div
                  key={date}
                  title={date}
                  className={`w-8 h-8 rounded flex items-center justify-center text-xs font-medium ${
                    completed
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {new Date(date + 'T12:00:00.000Z').getUTCDate()}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Green = day with completed goal
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
