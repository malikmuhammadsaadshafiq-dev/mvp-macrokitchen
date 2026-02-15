'use client'

import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Ingredient {
  id: string
  name: string
  weight: number
  costPerGram: number
  protein: number
  carbs: number
  fat: number
  calories: number
}

interface IngredientFormProps {
  ingredients: Ingredient[]
  onChange: (ingredients: Ingredient[]) => void
}

export function IngredientForm({ ingredients, onChange }: IngredientFormProps) {
  const [errors, setErrors] = useState<Record<string, string>>({})

  const addIngredient = () => {
    const newIngredient: Ingredient = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      weight: 0,
      costPerGram: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      calories: 0,
    }
    onChange([...ingredients, newIngredient])
  }

  const removeIngredient = (id: string) => {
    onChange(ingredients.filter((i) => i.id !== id))
  }

  const updateIngredient = (id: string, field: keyof Ingredient, value: string | number) => {
    const updated = ingredients.map((i) =>
      i.id === id ? { ...i, [field]: value } : i
    )
    onChange(updated)
    
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    }
  }

  const validateIngredient = (ing: Ingredient) => {
    if (!ing.name.trim()) return 'Name is required'
    if (ing.weight <= 0) return 'Weight must be greater than 0'
    if (ing.costPerGram < 0) return 'Cost cannot be negative'
    return null
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-white">Ingredients</label>
        <button
          type="button"
          onClick={addIngredient}
          className="flex items-center gap-1 px-3 py-1.5 text-sm bg-emerald-500/20 text-emerald-300 rounded-lg hover:bg-emerald-500/30 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Ingredient
        </button>
      </div>

      {ingredients.length === 0 && (
        <div className="text-center py-8 bg-white/5 rounded-lg border border-dashed border-white/20">
          <p className="text-sm text-white/50">No ingredients added yet</p>
          <button
            type="button"
            onClick={addIngredient}
            className="mt-2 text-sm text-emerald-400 hover:text-emerald-300"
          >
            Add your first ingredient
          </button>
        </div>
      )}

      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
        {ingredients.map((ing) => (
          <div
            key={ing.id}
            className={cn(
              "p-3 bg-white/5 rounded-lg border transition-colors",
              errors[ing.id] ? "border-red-500/50" : "border-white/10 hover:border-white/20"
            )}
          >
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs text-white/50 mb-1 block">Name</label>
                <input
                  type="text"
                  value={ing.name}
                  onChange={(e) => updateIngredient(ing.id, 'name', e.target.value)}
                  placeholder="e.g., Chicken Breast"
                  className="w-full px-3 py-1.5 bg-transparent border border-white/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Weight (g)</label>
                <input
                  type="number"
                  value={ing.weight || ''}
                  onChange={(e) => updateIngredient(ing.id, 'weight', parseFloat(e.target.value) || 0)}
                  placeholder="e.g., 500"
                  className="w-full px-3 py-1.5 bg-transparent border border-white/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-3">
              <div>
                <label className="text-xs text-white/50 mb-1 block">Cost/g</label>
                <input
                  type="number"
                  step="0.001"
                  value={ing.costPerGram || ''}
                  onChange={(e) => updateIngredient(ing.id, 'costPerGram', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="w-full px-2 py-1.5 bg-transparent border border-white/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Protein/g</label>
                <input
                  type="number"
                  step="0.01"
                  value={ing.protein || ''}
                  onChange={(e) => updateIngredient(ing.id, 'protein', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="w-full px-2 py-1.5 bg-transparent border border-white/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Carbs/g</label>
                <input
                  type="number"
                  step="0.01"
                  value={ing.carbs || ''}
                  onChange={(e) => updateIngredient(ing.id, 'carbs', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="w-full px-2 py-1.5 bg-transparent border border-white/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/50 mb-1 block">Fat/g</label>
                <input
                  type="number"
                  step="0.01"
                  value={ing.fat || ''}
                  onChange={(e) => updateIngredient(ing.id, 'fat', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                  className="w-full px-2 py-1.5 bg-transparent border border-white/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {errors[ing.id] && (
              <div className="text-xs text-red-400 mb-2">{errors[ing.id]}</div>
            )}

            <button
              type="button"
              onClick={() => removeIngredient(ing.id)}
              className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}