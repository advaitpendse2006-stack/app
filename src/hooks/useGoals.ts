import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export interface Goal {
  id: string
  user_id: string
  title: string
  completed: boolean
  notes: string | null
  created_at: string
  completed_at: string | null
}

function getTodayLocal(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function useGoals() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchGoals = useCallback(async () => {
    if (!user) return
    setLoading(true)
    setError(null)
    const today = getTodayLocal()
    const twoDaysAgo = new Date()
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2)
    const twoDaysAgoStr = twoDaysAgo.toISOString()
    const { data, error: fetchError } = await supabase
      .from('goals')
      .select('*')
      .gte('created_at', twoDaysAgoStr)
      .order('created_at', { ascending: true })

    const filtered = (data ?? []).filter((g) => {
      const created = new Date(g.created_at)
      const createdDate = `${created.getFullYear()}-${String(created.getMonth() + 1).padStart(2, '0')}-${String(created.getDate()).padStart(2, '0')}`
      return createdDate === today
    })

    if (fetchError) {
      setError(fetchError.message)
      setGoals([])
    } else {
      setGoals(filtered)
    }
    setLoading(false)
  }, [user])

  useEffect(() => {
    fetchGoals()
  }, [fetchGoals])

  const createGoal = async (title: string) => {
    if (!user) return { error: new Error('Not authenticated') }
    const { data, error: insertError } = await supabase
      .from('goals')
      .insert({ user_id: user.id, title })
      .select()
      .single()

    if (insertError) return { error: insertError }
    if (data) setGoals((prev) => [...prev, data])
    return { error: null }
  }

  const toggleGoal = async (id: string, completed: boolean, notes?: string) => {
    if (!user) return { error: new Error('Not authenticated') }

    const completedAt = completed ? new Date().toISOString() : null

    const { error: updateError } = await supabase
      .from('goals')
      .update({ completed, completed_at: completedAt, notes: notes ?? null })
      .eq('id', id)

    if (updateError) return { error: updateError }

    if (completed) {
      await supabase.from('goal_completions').insert({
        user_id: user.id,
        goal_id: id,
        notes: notes ?? null
      })
    } else {
      await supabase.from('goal_completions').delete().eq('goal_id', id)
    }

    setGoals((prev) =>
      prev.map((g) =>
        g.id === id ? { ...g, completed, completed_at: completedAt, notes: notes ?? g.notes } : g
      )
    )
    return { error: null }
  }

  const deleteGoal = async (id: string) => {
    const { error: deleteError } = await supabase.from('goals').delete().eq('id', id)
    if (deleteError) return { error: deleteError }
    setGoals((prev) => prev.filter((g) => g.id !== id))
    return { error: null }
  }

  return { goals, loading, error, fetchGoals, createGoal, toggleGoal, deleteGoal }
}
