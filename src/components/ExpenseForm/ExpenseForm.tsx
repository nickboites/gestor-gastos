import { useState, useEffect } from 'react'
import { useExpenses } from '../../hooks/useExpenses'
import { useCategories } from '../../hooks/useCategories'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { X } from 'lucide-react'

interface ExpenseFormProps {
  onClose: () => void
  expense?: {
    id: string
    title: string
    amount: number
    category: string
    description: string | null
    date: string
  }
}

export const ExpenseForm = ({ onClose, expense }: ExpenseFormProps) => {
  const { addExpense, updateExpense } = useExpenses()
  const { categories, loading: categoriesLoading, initializeDefaultCategories } = useCategories()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: expense?.title || '',
    amount: expense?.amount || 0,
    category: expense?.category || '',
    description: expense?.description || '',
    date: expense?.date || new Date().toISOString().split('T')[0]
  })

  // Inicializar categorías por defecto si no hay ninguna
  useEffect(() => {
    if (!categoriesLoading && categories.length === 0) {
      initializeDefaultCategories()
    }
  }, [categories.length, categoriesLoading, initializeDefaultCategories])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!formData.title.trim()) {
      setError('El título es requerido')
      setLoading(false)
      return
    }

    if (formData.amount <= 0) {
      setError('El monto debe ser mayor a 0')
      setLoading(false)
      return
    }

    if (!formData.category) {
      setError('La categoría es requerida')
      setLoading(false)
      return
    }

    try {
      if (expense) {
        // Actualizar gasto existente
        const { error } = await updateExpense(expense.id, {
          title: formData.title,
          amount: formData.amount,
          category: formData.category,
          description: formData.description || null,
          date: formData.date,
          updated_at: new Date().toISOString()
        })
        
        if (error) {
          setError(error.message)
        } else {
          onClose()
        }
      } else {
        // Crear nuevo gasto
        const { error } = await addExpense({
          title: formData.title,
          amount: formData.amount,
          category: formData.category,
          description: formData.description || null,
          date: formData.date,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        
        if (error) {
          setError(error.message)
        } else {
          onClose()
        }
      }
    } catch (err) {
      setError('Error inesperado. Inténtalo de nuevo.')
    }
    
    setLoading(false)
  }

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>
          {expense ? 'Editar Gasto' : 'Nuevo Gasto'}
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">Título *</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ej: Almuerzo en restaurante"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Monto (€) *</label>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) || 0 })}
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Categoría *</label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            >
              <option value="">Selecciona una categoría</option>
              {categories
                .filter((category) => category && category.name)
                .map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.icon} {category.name}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Fecha *</label>
            <Input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Descripción</label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detalles adicionales del gasto..."
              rows={3}
            />
          </div>

          <div className="flex space-x-2 pt-4">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? 'Guardando...' : (expense ? 'Actualizar' : 'Crear Gasto')}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
