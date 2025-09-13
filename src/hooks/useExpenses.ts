import { useState, useEffect } from 'react'
import { supabaseClient, Database } from '../lib/supabase'
import { useAuth } from './useAuth'

type Expense = Database['public']['Tables']['expenses']['Row']
type ExpenseInsert = Database['public']['Tables']['expenses']['Insert']
type ExpenseUpdate = Database['public']['Tables']['expenses']['Update']

export const useExpenses = () => {
  const { user } = useAuth()
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)

  const fetchExpenses = async () => {
    if (!user) return

    setLoading(true)
    const { data, error } = await supabaseClient
      .from('expenses')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false })

    if (error) {
      console.error('Error fetching expenses:', error)
    } else {
      setExpenses(data || [])
    }
    setLoading(false)
  }

  const addExpense = async (expense: Omit<ExpenseInsert, 'user_id'>) => {
    if (!user) return { error: 'User not authenticated' }

    const { data, error } = await supabaseClient
      .from('expenses')
      .insert([{ ...expense, user_id: user.id }])
      .select()

    if (!error && data) {
      setExpenses(prev => [data[0], ...prev])
    }

    return { data, error }
  }

  const updateExpense = async (id: string, updates: ExpenseUpdate) => {
    const { data, error } = await supabaseClient
      .from('expenses')
      .update(updates)
      .eq('id', id)
      .select()

    if (!error && data) {
      setExpenses(prev => 
        prev.map(expense => 
          expense.id === id ? data[0] : expense
        )
      )
    }

    return { data, error }
  }

  const deleteExpense = async (id: string) => {
    const { error } = await supabaseClient
      .from('expenses')
      .delete()
      .eq('id', id)

    if (!error) {
      setExpenses(prev => prev.filter(expense => expense.id !== id))
    }

    return { error }
  }

  useEffect(() => {
    fetchExpenses()
  }, [user])

  return {
    expenses,
    loading,
    addExpense,
    updateExpense,
    deleteExpense,
    refetch: fetchExpenses,
  }
}
