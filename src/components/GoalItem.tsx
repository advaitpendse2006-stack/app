import { useState } from 'react'
import type { Goal } from '../hooks/useGoals'

interface GoalItemProps {
  goal: Goal
  onToggle: (id: string, completed: boolean, notes?: string) => Promise<{ error: unknown }>
  onDelete: (id: string) => Promise<{ error: unknown }>
}

export function GoalItem({ goal, onToggle, onDelete }: GoalItemProps) {
  const [showNotes, setShowNotes] = useState(false)
  const [notesInput, setNotesInput] = useState(goal.notes ?? '')
  const [updating, setUpdating] = useState(false)

  const handleToggle = async () => {
    setUpdating(true)
    await onToggle(goal.id, !goal.completed)
    setUpdating(false)
  }

  const handleSaveNotes = async () => {
    setUpdating(true)
    await onToggle(goal.id, goal.completed, notesInput || undefined)
    setShowNotes(false)
    setUpdating(false)
  }

  const handleDelete = async () => {
    if (!confirm('Delete this goal?')) return
    setUpdating(true)
    await onDelete(goal.id)
    setUpdating(false)
  }

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg border transition-colors ${
        goal.completed ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200'
      }`}
    >
      <button
        type="button"
        onClick={handleToggle}
        disabled={updating}
        className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
          goal.completed
            ? 'bg-emerald-500 border-emerald-500 text-white'
            : 'border-slate-300 hover:border-emerald-400'
        }`}
      >
        {goal.completed && (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={`font-medium ${
            goal.completed ? 'text-slate-500 line-through' : 'text-slate-800'
          }`}
        >
          {goal.title}
        </p>
        {goal.notes && !showNotes && (
          <p className="mt-1 text-sm text-slate-500">{goal.notes}</p>
        )}
        {showNotes ? (
          <div className="mt-2 space-y-2">
            <textarea
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              placeholder="Add optional notes..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              rows={2}
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSaveNotes}
                disabled={updating}
                className="text-sm px-3 py-1 bg-emerald-600 text-white rounded hover:bg-emerald-700 disabled:opacity-50"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => {
                  setNotesInput(goal.notes ?? '')
                  setShowNotes(false)
                }}
                className="text-sm px-3 py-1 text-slate-600 hover:text-slate-800"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowNotes(true)}
            className="mt-1 text-sm text-emerald-600 hover:text-emerald-700"
          >
            {goal.notes ? 'Edit notes' : 'Add notes'}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleDelete}
        disabled={updating}
        className="flex-shrink-0 p-1 text-slate-400 hover:text-red-600 transition-colors"
        aria-label="Delete goal"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  )
}
