import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useGoals } from '../hooks/useGoals'
import { GoalItem } from '../components/GoalItem'
import { Layout } from '../components/Layout'

export function Dashboard() {
  const { user, signOut } = useAuth()
  const { goals, loading, error, createGoal, toggleGoal, deleteGoal } = useGoals()
  const [newGoalTitle, setNewGoalTitle] = useState('')
  const [creating, setCreating] = useState(false)

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault()
    const title = newGoalTitle.trim()
    if (!title) return
    setCreating(true)
    await createGoal(title)
    setNewGoalTitle('')
    setCreating(false)
  }

  return (
    <Layout>
      <div className="max-w-xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-xl font-semibold text-slate-800">Today&apos;s Goals</h1>
            <p className="text-sm text-slate-500 mt-0.5">
              {user?.email}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/progress"
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Progress
            </Link>
            <button
              type="button"
              onClick={() => signOut()}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Sign out
            </button>
          </div>
        </header>

        <form onSubmit={handleAddGoal} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder="Add a goal..."
            className="flex-1 px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
          <button
            type="submit"
            disabled={creating || !newGoalTitle.trim()}
            className="px-4 py-2.5 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Add
          </button>
        </form>

        {error && (
          <p className="mb-4 text-sm text-red-600">{error}</p>
        )}

        {loading ? (
          <div className="text-slate-500 py-8 text-center">Loading goals...</div>
        ) : goals.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <p className="mb-2">No goals for today yet.</p>
            <p className="text-sm">Add one above to get started!</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {goals.map((goal) => (
              <li key={goal.id}>
                <GoalItem
                  goal={goal}
                  onToggle={toggleGoal}
                  onDelete={deleteGoal}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  )
}
