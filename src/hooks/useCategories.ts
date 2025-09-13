import { useState, useEffect } from 'react'
import { supabaseClient, Database } from '../lib/supabase'
import { useAuth } from './useAuth'

type Category = Database['public']['Tables']['categories']['Row']
type CategoryInsert = Database['public']['Tables']['categories']['Insert']

export const useCategories = () => {
  const { user } = useAuth()
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  const fetchCategories = async () => {
    if (!user) return

    setLoading(true)
    const { data, error } = await supabaseClient
      .from('categories')
      .select('*')
      .eq('user_id', user.id)
      .order('name')

    if (error) {
      console.error('Error fetching categories:', error)
    } else {
      setCategories(data || [])
    }
    setLoading(false)
  }

  const addCategory = async (category: Omit<CategoryInsert, 'user_id'>) => {
    if (!user) return { error: 'User not authenticated' }

    const { data, error } = await supabaseClient
      .from('categories')
      .insert([{ ...category, user_id: user.id }])
      .select()

    if (!error && data) {
      setCategories(prev => [...prev, data[0]])
    }

    return { data, error }
  }

  const deleteCategory = async (id: string) => {
    const { error } = await supabaseClient
      .from('categories')
      .delete()
      .eq('id', id)

    if (!error) {
      setCategories(prev => prev.filter(category => category.id !== id))
    }

    return { error }
  }

  useEffect(() => {
    fetchCategories()
  }, [user])

  // Categorías por defecto
  const defaultCategories = [
    { name: 'Alimentación', color: '#ef4444', icon: '🍔' },
    { name: 'Transporte', color: '#3b82f6', icon: '🚗' },
    { name: 'Entretenimiento', color: '#8b5cf6', icon: '🎬' },
    { name: 'Salud', color: '#10b981', icon: '🏥' },
    { name: 'Compras', color: '#f59e0b', icon: '🛍️' },
    { name: 'Servicios', color: '#6b7280', icon: '🔧' },
  ]

  const initializeDefaultCategories = async () => {
    if (!user || categories.length > 0) return

    for (const category of defaultCategories) {
      await addCategory(category)
    }
  }

  return {
    categories,
    loading,
    addCategory,
    deleteCategory,
    refetch: fetchCategories,
    initializeDefaultCategories,
  }
}
