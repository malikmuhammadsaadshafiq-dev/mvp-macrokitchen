'use client'

import { useState } from 'react'
import { Trash2, ChefHat, Clock, Users, Flame, DollarSign, ChevronDown, ChevronUp } from 'lucide-react'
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

interface Recipe {
  id: string
  name: string
  description: string
  servings: number
  prepTime: number
  ingredients: Ingredient[]
  dietaryTags: string[]
  completionRate: number
  createdAt: string
}

interface RecipeCardProps {
  recipe: Recipe
  onDelete: (id: string) => void
  isDeleting: boolean
}

export function RecipeCard({ recipe, onDelete, isDeleting }: RecipeCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [scaleFactor, setScaleFactor] = useState(1)

  const totals = recipe.ingredients.reduce(
    (acc, ing) => ({
      protein: acc.protein + ing.protein * ing.weight,
      carbs: acc.carbs + ing.carbs * ing.weight,
      fat: acc.fat + ing.fat * ing.weight,
      calories: acc.calories + ing.calories * ing.weight,
      cost: acc.cost + ing.costPerGram * ing.weight,
    }),
    { protein: 0, carbs: 0, fat: 0, calories: 0, cost: 0 }
  )

  const perServing = {
    protein: totals.protein / recipe.servings,
    carbs: totals.carbs / recipe.servings,
    fat: totals.fat / recipe.servings,
    calories: totals.calories / recipe.servings,
    cost: totals.cost / recipe.servings,
  }

  const scaledServings = Math.round(recipe.servings * scaleFactor)

  return (
    <div
      className={cn(
        "bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-4 transition-all duration-200",
        "hover:bg-white/10 hover:border-emerald-500/40",
        isDeleting && "opacity-0 scale-95"
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white mb-1">{recipe.name}</h3>
          <p className="text-sm text-white/70 line-clamp-2">{recipe.description}</p>
        </div>
        <button
          onClick={() => onDelete(recipe.id)}
          className="p-2 text-white/50 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors ml-2"
          aria-label="Delete recipe"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {recipe.dietaryTags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs font-medium bg-emerald-500/20 text-emerald-300 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm text-white/80">
          <Clock className="w-4 h-4 text-emerald-400" />
          <span>{recipe.prepTime}m</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/80">
          <Users className="w-4 h-4 text-emerald-400" />
          <span>{scaledServings} srv</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/80">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <span className="font-variant-numeric">${(perServing.cost * scaleFactor).toFixed(2)}</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4 p-3 bg-black/20 rounded-lg">
        <div className="text-center">
          <div className="text-xs text-white/50 mb-1">Protein</div>
          <div className="text-sm font-semibold text-emerald-300 font-variant-numeric">
            {Math.round(perServing.protein * scaleFactor)}g
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-white/50 mb-1">Carbs</div>
          <div className="text-sm font-semibold text-cyan-300 font-variant-numeric">
            {Math.round(perServing.carbs * scaleFactor)}g
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-white/50 mb-1">Fat</div>
          <div className="text-sm font-semibold text-amber-300 font-variant-numeric">
            {Math.round(perServing.fat * scaleFactor)}g
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-white/50 mb-1">Cals</div>
          <div className="text-sm font-semibold text-white font-variant-numeric">
            {Math.round(perServing.calories * scaleFactor)}
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="text-xs text-white/50 mb-1 block">Scale Recipe</label>
        <input
          type="range"
          min="0.5"
          max="3"
          step="0.5"
          value={scaleFactor}
          onChange={(e) => setScaleFactor(parseFloat(e.target.value))}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-400"
        />
        <div className="flex justify-between text-xs text-white/40 mt-1">
          <span>0.5x</span>
          <span className="text-emerald-400 font-medium">{scaleFactor}x</span>
          <span>3x</span>
        </div>
      </div>

      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-center gap-1 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
      >
        {expanded ? 'Hide Ingredients' : 'View Ingredients'}
        {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-white/10 animate-fade-in">
          <div className="space-y-2">
            {recipe.ingredients.map((ing) => (
              <div key={ing.id} className="flex justify-between text-sm">
                <span className="text-white/70">{ing.name}</span>
                <span className="text-white/50 font-variant-numeric">
                  {Math.round(ing.weight * scaleFactor)}g
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}