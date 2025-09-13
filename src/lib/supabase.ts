import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key'

// Modo desarrollo: usar cliente mock si no hay variables de entorno
const isDevelopment = !import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Mock para desarrollo
export const mockSupabase = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: (callback: any) => {
      // Simular usuario logueado después de 1 segundo
      setTimeout(() => {
        callback('SIGNED_IN', { 
          user: { 
            id: 'demo-user', 
            email: 'demo@example.com' 
          } 
        })
      }, 1000)
      return { data: { subscription: { unsubscribe: () => {} } } }
    },
    signUp: async (credentials: any) => ({ 
      data: { user: { id: 'demo-user', email: credentials.email } }, 
      error: null 
    }),
    signInWithPassword: async (credentials: any) => ({ 
      data: { user: { id: 'demo-user', email: credentials.email } }, 
      error: null 
    }),
    signOut: async () => ({ error: null })
  },
  from: (table: string) => ({
    select: () => ({
      eq: () => ({
        order: () => ({ data: [], error: null })
      }),
      data: [],
      error: null
    }),
    insert: () => ({
      select: () => ({ data: [], error: null })
    }),
    update: () => ({
      eq: () => ({
        select: () => ({ data: [], error: null })
      })
    }),
    delete: () => ({
      eq: () => ({ error: null })
    })
  })
}

export const supabaseClient = isDevelopment ? mockSupabase : supabase

// Tipos para la base de datos
export type Database = {
  public: {
    Tables: {
      expenses: {
        Row: {
          id: string
          user_id: string
          title: string
          amount: number
          category: string
          description: string | null
          date: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          amount: number
          category: string
          description?: string | null
          date: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          amount?: number
          category?: string
          description?: string | null
          date?: string
          created_at?: string
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          user_id: string
          name: string
          color: string
          icon: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          color: string
          icon: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          color?: string
          icon?: string
          created_at?: string
        }
      }
    }
  }
}
