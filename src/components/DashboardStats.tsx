'use client'

import { TrendingUp, DollarSign, ChefHat, Target, CheckCircle2, Calendar } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Recipe {
  id: string
  name: string
  servings: number
  ingredients: {
    weight: number
    costPerGram: number
    protein: number
    carbs: number
    fat: number
    calories: number
  }[]
  completionRate: number
  createdAt: string
}

interface DashboardStatsProps {
  recipes: Recipe[]
}

export function DashboardStats({ recipes }: DashboardStatsProps) {
  const totalRecipes = recipes.length
  
  const avgCost = recipes.length > 0
    ? recipes.reduce((sum, r) => {
        const cost = r.ingredients.reduce((s, i) => s + (i.costPerGram * i.weight), 0)
        return sum + (cost / r.servings)
      }, 0) / recipes.length
    : 0

  const avgCompletion = recipes.length > 0
    ? recipes.reduce((sum, r) => sum + r.completionRate, 0) / recipes.length
    : 0

  const totalMacros = recipes.reduce((acc, r) => {
    const recipeMacros = r.ingredients.reduce((sum, i) => ({
      protein: sum.protein + i.protein * i.weight,
      carbs: sum.carbs + i.carbs * i.weight,
      fat: sum.fat + i.fat * i.weight,
      calories: sum.calories + i.calories * i.weight,
    }), { protein: 0, carbs: 0, fat: 0, calories: 0 })
    
    return {
      protein: acc.protein + (recipeMacros.protein / r.servings),
      carbs: acc.carbs + (recipeMacros.carbs / r.servings),
      fat: acc.fat + (recipeMacros.fat / r.servings),
      calories: acc.calories + (recipeMacros.calories / r.servings),
    }
  }, { protein: 0, carbs: 0, fat: 0, calories: 0 })

  const avgMacros = recipes.length > 0 ? {
    protein: totalMacros.protein / recipes.length,
    carbs: totalMacros.carbs / recipes.length,
    fat: totalMacros.fat / recipes.length,
    calories: totalMacros.calories / recipes.length,
  } : { protein: 0, carbs: 0, fat: 0, calories: 0 }

  const macroPercentages = {
    protein: avgMacros.calories > 0 ? (avgMacros.protein * 4 / avgMacros.calories) * 100 : 0,
    carbs: avgMacros.calories > 0 ? (avgMacros.carbs * 4 / avgMacros.calories) * 100 : 0,
    fat: avgMacros.calories > 0 ? (avgMacros.fat * 9 / avgMacros.calories) * 100 : 0,
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <ChefHat className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-sm text-white/60">Total Recipes</span>
          </div>
          <div className="text-2xl font-bold text-white font-variant-numeric">{totalRecipes}</div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-cyan-500/20 rounded-lg">
              <DollarSign className="w-5 h-5 text-cyan-400" />
            </div>
            <span className="text-sm text-white/60">Avg Cost/Serving</span>
          </div>
          <div className="text-2xl font-bold text-white font-variant-numeric">${avgCost.toFixed(2)}</div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-500/20 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-sm text-white/60">Completion Rate</span>
          </div>
          <div className="text-2xl font-bold text-white font-variant-numeric">{Math.round(avgCompletion)}%</div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Calendar className="w-5 h-5 text-purple-400" />
            </div>
            <span className="text-sm text-white/60">Weekly Preps</span>
          </div>
          <div className="text-2xl font-bold text-white font-variant-numeric">{Math.round(totalRecipes * 0.7)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-400" />
            Macro Distribution
          </h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/70">Protein</span>
                <span className="text-emerald-400 font-variant-numeric">{Math.round(macroPercentages.protein)}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-500"
                  style={{ width: `${Math.min(macroPercentages.protein, 100)}%` }}
                />
              </div>
              <div className="text-xs text-white/40 mt-1 font-variant-numeric">{Math.round(avgMacros.protein)}g avg</div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/70">Carbohydrates</span>
                <span className="text-cyan-400 font-variant-numeric">{Math.round(macroPercentages.carbs)}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-500"
                  style={{ width: `${Math.min(macroPercentages.carbs, 100)}%` }}
                />
              </div>
              <div className="text-xs text-white/40 mt-1 font-variant-numeric">{Math.round(avgMacros.carbs)}g avg</div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-white/70">Fat</span>
                <span className="text-amber-400 font-variant-numeric">{Math.round(macroPercentages.fat)}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 transition-all duration-500"
                  style={{ width: `${Math.min(macroPercentages.fat, 100)}%` }}
                />
              </div>
              <div className="text-xs text-white/40 mt-1 font-variant-numeric">{Math.round(avgMacros.fat)}g avg</div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recipes.slice(0, 5).map((recipe, idx) => (
              <div key={recipe.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <div className="text-sm text-white font-medium">{recipe.name}</div>
                  <div className="text-xs text-white/50">{recipe.createdAt}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-emerald-400 font-variant-numeric">
                    {Math.round(recipe.completionRate)}%
                  </div>
                  <div className="text-xs text-white/40">completed</div>
                </div>
              </div>
            ))}
            {recipes.length === 0 && (
              <div className="text-center py-8 text-white/40 text-sm">No recent activity</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}