import { useState } from 'react'
import { useExpenses } from '../../hooks/useExpenses'
import { Button } from '../ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { ExpenseForm } from '../ExpenseForm/ExpenseForm'
import { formatCurrency, formatDate } from '../../lib/utils'
import { Edit, Trash2, Calendar, Tag } from 'lucide-react'

interface ExpenseListProps {
  expenses: Array<{
    id: string
    title: string
    amount: number
    category: string
    description: string | null
    date: string
    created_at: string
  }>
  categories: Array<{
    id: string
    name: string
    color: string
    icon: string
  }>
}

export const ExpenseList = ({ expenses, categories }: ExpenseListProps) => {
  const { deleteExpense } = useExpenses()
  const [editingExpense, setEditingExpense] = useState<any>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const getCategoryDetails = (categoryName: string) => {
    return categories.find(cat => cat.name === categoryName) || {
      icon: '💰',
      color: '#6b7280'
    }
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este gasto?')) {
      setDeletingId(id)
      const { error } = await deleteExpense(id)
      
      if (error) {
        console.error('Error deleting expense:', error)
        alert('Error al eliminar el gasto')
      }
      
      setDeletingId(null)
    }
  }

  if (expenses.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center">
            <div className="text-6xl mb-4">💸</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay gastos que mostrar
            </h3>
            <p className="text-gray-600">
              Los gastos que agregues aparecerán aquí
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <div className="space-y-4">
        {expenses.map((expense) => {
          const categoryDetails = getCategoryDetails(expense.category)
          
          return (
            <Card key={expense.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-xl">{categoryDetails.icon}</span>
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">
                          {expense.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Tag className="w-4 h-4" />
                            <span>{expense.category}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(expense.date)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {expense.description && (
                      <p className="text-gray-600 text-sm mt-2 ml-8">
                        {expense.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">
                        {formatCurrency(expense.amount)}
                      </p>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setEditingExpense(expense)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(expense.id)}
                        disabled={deletingId === expense.id}
                      >
                        {deletingId === expense.id ? (
                          <div className="w-4 h-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Edit Expense Modal */}
      {editingExpense && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
            <ExpenseForm
              expense={editingExpense}
              onClose={() => setEditingExpense(null)}
            />
          </div>
        </div>
      )}
    </>
  )
}
