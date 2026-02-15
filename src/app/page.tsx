'use client'

import { useState, useEffect } from 'react'
import { Search, Plus, Settings, Home, BarChart3, Download, Moon, Sun, ChefHat, Filter, Sparkles, Loader2, X } from 'lucide-react'
import { RecipeCard } from '@/components/RecipeCard'
import { DashboardStats } from '@/components/DashboardStats'
import { IngredientForm } from '@/components/IngredientForm'
import { askAI } from '@/lib/ai'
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

const initialRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Grilled Chicken & Sweet Potato Bowl',
    description: 'Lean protein with complex carbs, perfect for post-workout recovery. Features herb-marinated chicken breast and roasted sweet potatoes with steamed broccoli.',
    servings: 5,
    prepTime: 45,
    ingredients: [
      { id: 'i1', name: 'Chicken Breast', weight: 1000, costPerGram: 0.015, protein: 0.23, carbs: 0, fat: 0.035, calories: 1.65 },
      { id: 'i2', name: 'Sweet Potato', weight: 800, costPerGram: 0.003, protein: 0.02, carbs: 0.20, fat: 0.001, calories: 0.86 },
      { id: 'i3', name: 'Olive Oil', weight: 30, costPerGram: 0.012, protein: 0, carbs: 0, fat: 0.99, calories: 8.84 },
      { id: 'i4', name: 'Broccoli', weight: 400, costPerGram: 0.004, protein: 0.028, carbs: 0.07, fat: 0.004, calories: 0.34 }
    ],
    dietaryTags: ['High Protein', 'Gluten Free', 'Dairy Free'],
    completionRate: 85,
    createdAt: '2024-03-15'
  },
  {
    id: '2',
    name: 'Teriyaki Salmon with Quinoa',
    description: 'Omega-rich salmon glazed with house-made teriyaki sauce, served over fluffy quinoa with sesame seeds and scallions.',
    servings: 4,
    prepTime: 30,
    ingredients: [
      { id: 'i5', name: 'Salmon Fillet', weight: 600, costPerGram: 0.025, protein: 0.25, carbs: 0, fat: 0.14, calories: 2.08 },
      { id: 'i6', name: 'Quinoa', weight: 300, costPerGram: 0.008, protein: 0.14, carbs: 0.64, fat: 0.06, calories: 3.68 },
      { id: 'i7', name: 'Teriyaki Sauce', weight: 120, costPerGram: 0.006, protein: 0.06, carbs: 0.42, fat: 0, calories: 1.92 },
      { id: 'i8', name: 'Sesame Seeds', weight: 20, costPerGram: 0.015, protein: 0.17, carbs: 0.23, fat: 0.49, calories: 5.73 }
    ],
    dietaryTags: ['High Protein', 'Pescatarian', 'Dairy Free'],
    completionRate: 92,
    createdAt: '2024-03-14'
  },
  {
    id: '3',
    name: 'Turkey & Black Bean Chili',
    description: 'Hearty batch-cook friendly chili using lean ground turkey, black beans, and kidney beans in a rich tomato base with chili spices.',
    servings: 8,
    prepTime: 60,
    ingredients: [
      { id: 'i9', name: 'Ground Turkey', weight: 900, costPerGram: 0.012, protein: 0.27, carbs: 0, fat: 0.10, calories: 1.80 },
      { id: 'i10', name: 'Black Beans', weight: 500, costPerGram: 0.004, protein: 0.09, carbs: 0.24, fat: 0.01, calories: 1.32 },
      { id: 'i11', name: 'Kidney Beans', weight: 500, costPerGram: 0.004, protein: 0.09, carbs: 0.23, fat: 0.005, calories: 1.27 },
      { id: 'i12', name: 'Crushed Tomatoes', weight: 800, costPerGram: 0.002, protein: 0.02, carbs: 0.07, fat: 0.001, calories: 0.32 }
    ],
    dietaryTags: ['High Protein', 'Gluten Free', 'Meal Prep Friendly'],
    completionRate: 78,
    createdAt: '2024-03-13'
  },
  {
    id: '4',
    name: 'Mediterranean Chickpea Salad',
    description: 'Refreshing plant-based option with chickpeas, cucumber, cherry tomatoes, red onion, and feta cheese in lemon herb dressing.',
    servings: 6,
    prepTime: 20,
    ingredients: [
      { id: 'i13', name: 'Chickpeas', weight: 600, costPerGram: 0.003, protein: 0.09, carbs: 0.27, fat: 0.03, calories: 1.64 },
      { id: 'i14', name: 'Cucumber', weight: 300, costPerGram: 0.002, protein: 0.01, carbs: 0.04, fat: 0, calories: 0.15 },
      { id: 'i15', name: 'Cherry Tomatoes', weight: 250, costPerGram: 0.008, protein: 0.01, carbs: 0.04, fat: 0.002, calories: 0.18 },
      { id: 'i16', name: 'Feta Cheese', weight: 150, costPerGram: 0.018, protein: 0.14, carbs: 0.04, fat: 0.21, calories: 2.64 }
    ],
    dietaryTags: ['Vegetarian', 'Mediterranean', 'No Cook'],
    completionRate: 95,
    createdAt: '2024-03-12'
  },
  {
    id: '5',
    name: 'Beef & Broccoli Stir Fry',
    description: 'Classic takeout favorite made healthier with lean sirloin strips, fresh broccoli florets, and ginger-garlic sauce over brown rice.',
    servings: 5,
    prepTime: 25,
    ingredients: [
      { id: 'i17', name: 'Beef Sirloin', weight: 700, costPerGram: 0.022, protein: 0.26, carbs: 0, fat: 0.15, calories: 2.50 },
      { id: 'i18', name: 'Broccoli', weight: 500, costPerGram: 0.004, protein: 0.028, carbs: 0.07, fat: 0.004, calories: 0.34 },
      { id: 'i19', name: 'Brown Rice', weight: 400, costPerGram: 0.003, protein: 0.03, carbs: 0.23, fat: 0.009, calories: 1.12 },
      { id: 'i20', name: 'Soy Sauce', weight: 60, costPerGram: 0.005, protein: 0.07, carbs: 0.05, fat: 0, calories: 0.53 }
    ],
    dietaryTags: ['High Protein', 'Asian', 'Dairy Free'],
    completionRate: 88,
    createdAt: '2024-03-11'
  },
  {
    id: '6',
    name: 'Crispy Tofu Buddha Bowl',
    description: 'Plant-based power bowl with crispy baked tofu, roasted chickpeas, avocado, and tahini dressing over mixed greens.',
    servings: 4,
    prepTime: 40,
    ingredients: [
      { id: 'i21', name: 'Extra Firm Tofu', weight: 500, costPerGram: 0.008, protein: 0.17, carbs: 0.02, fat: 0.09, calories: 1.45 },
      { id: 'i22', name: 'Avocado', weight: 200, costPerGram: 0.012, protein: 0.02, carbs: 0.09, fat: 0.15, calories: 1.60 },
      { id: 'i23', name: 'Chickpeas', weight: 300, costPerGram: 0.003, protein: 0.09, carbs: 0.27, fat: 0.03, calories: 1.64 },
      { id: 'i24', name: 'Tahini', weight: 60, costPerGram: 0.018, protein: 0.17, carbs: 0.16, fat: 0.54, calories: 5.95 }
    ],
    dietaryTags: ['Vegan', 'High Protein', 'Gluten Free'],
    completionRate: 82,
    createdAt: '2024-03-10'
  },
  {
    id: '7',
    name: 'Shrimp Pasta Primavera',
    description: 'Light and fresh pasta dish with succulent shrimp, seasonal vegetables, and whole wheat pasta in white wine sauce.',
    servings: 6,
    prepTime: 35,
    ingredients: [
      { id: 'i25', name: 'Shrimp', weight: 600, costPerGram: 0.028, protein: 0.24, carbs: 0.002, fat: 0.03, calories: 0.99 },
      { id: 'i26', name: 'Whole Wheat Pasta', weight: 450, costPerGram: 0.004, protein: 0.13, carbs: 0.75, fat: 0.04, calories: 3.48 },
      { id: 'i27', name: 'Zucchini', weight: 300, costPerGram: 0.003, protein: 0.01, carbs: 0.03, fat: 0.001, calories: 0.17 },
      { id: 'i28', name: 'Bell Peppers', weight: 250, costPerGram: 0.005, protein: 0.01, carbs: 0.06, fat: 0.003, calories: 0.31 }
    ],
    dietaryTags: ['Pescatarian', 'Italian', 'High Protein'],
    completionRate: 90,
    createdAt: '2024-03-09'
  },
  {
    id: '8',
    name: 'Pork Tenderloin with Roasted Vegetables',
    description: 'Lean pork tenderloin rubbed with herbs and garlic, served with honey-glazed carrots and parsnips.',
    servings: 5,
    prepTime: 50,
    ingredients: [
      { id: 'i29', name: 'Pork Tenderloin', weight: 800, costPerGram: 0.018, protein: 0.26, carbs: 0, fat: 0.04, calories: 1.43 },
      { id: 'i30', name: 'Carrots', weight: 400, costPerGram: 0.002, protein: 0.009, carbs: 0.10, fat: 0.002, calories: 0.41 },
      { id: 'i31', name: 'Parsnips', weight: 350, costPerGram: 0.004, protein: 0.015, carbs: 0.18, fat: 0.003, calories: 0.75 },
      { id: 'i32', name: 'Honey', weight: 40, costPerGram: 0.025, protein: 0.003, carbs: 0.82, fat: 0, calories: 3.04 }
    ],
    dietaryTags: ['High Protein', 'Gluten Free', 'Paleo Friendly'],
    completionRate: 76,
    createdAt: '2024-03-08'
  },
  {
    id: '9',
    name: 'Coconut Lentil Curry',
    description: 'Hearty vegan curry with red lentils, coconut milk, and aromatic spices served over basmati rice.',
    servings: 6,
    prepTime: 40,
    ingredients: [
      { id: 'i33', name: 'Red Lentils', weight: 400, costPerGram: 0.004, protein: 0.09, carbs: 0.20, fat: 0.008, calories: 1.16 },
      { id: 'i34', name: 'Coconut Milk', weight: 400, costPerGram: 0.008, protein: 0.02, carbs: 0.03, fat: 0.24, calories: 2.30 },
      { id: 'i35', name: 'Basmati Rice', weight: 300, costPerGram: 0.003, protein: 0.027, carbs: 0.79, fat: 0.003, calories: 3.65 },
      { id: 'i36', name: 'Curry Paste', weight: 80, costPerGram: 0.012, protein: 0.02, carbs: 0.10, fat: 0.08, calories: 1.20 }
    ],
    dietaryTags: ['Vegan', 'Gluten Free', 'Indian'],
    completionRate: 94,
    createdAt: '2024-03-07'
  },
  {
    id: '10',
    name: 'Egg & Veggie Muffin Cups',
    description: 'Grab-and-go breakfast muffins packed with eggs, spinach, tomatoes, and cheddar cheese.',
    servings: 12,
    prepTime: 30,
    ingredients: [
      { id: 'i37', name: 'Eggs', weight: 600, costPerGram: 0.004, protein: 0.13, carbs: 0.007, fat: 0.11, calories: 1.55 },
      { id: 'i38', name: 'Spinach', weight: 150, costPerGram: 0.008, protein: 0.03, carbs: 0.04, fat: 0.004, calories: 0.23 },
      { id: 'i39', name: 'Cherry Tomatoes', weight: 200, costPerGram: 0.008, protein: 0.01, carbs: 0.04, fat: 0.002, calories: 0.18 },
      { id: 'i40', name: 'Cheddar Cheese', weight: 150, costPerGram: 0.016, protein: 0.25, carbs: 0.01, fat: 0.33, calories: 4.02 }
    ],
    dietaryTags: ['Vegetarian', 'Breakfast', 'Keto Friendly'],
    completionRate: 98,
    createdAt: '2024-03-06'
  },
  {
    id: '11',
    name: 'Herb-Crusted Cod with Asparagus',
    description: 'Mild white fish with crispy herb crust, served with roasted asparagus and lemon wedges.',
    servings: 4,
    prepTime: 25,
    ingredients: [
      { id: 'i41', name: 'Cod Fillet', weight: 600, costPerGram: 0.032, protein: 0.18, carbs: 0, fat: 0.008, calories: 0.82 },
      { id: 'i42', name: 'Asparagus', weight: 400, costPerGram: 0.012, protein: 0.022, carbs: 0.04, fat: 0.001, calories: 0.20 },
      { id: 'i43', name: 'Breadcrumbs', weight: 80, costPerGram: 0.006, protein: 0.13, carbs: 0.72, fat: 0.05, calories: 3.95 },
      { id: 'i44', name: 'Butter', weight: 40, costPerGram: 0.020, protein: 0.01, carbs: 0.01, fat: 0.81, calories: 7.17 }
    ],
    dietaryTags: ['Pescatarian', 'Low Carb', 'Gluten Free'],
    completionRate: 87,
    createdAt: '2024-03-05'
  },
  {
    id: '12',
    name: 'Chicken Fajita Bowls',
    description: 'Southwest seasoned chicken with sautéed peppers and onions, served with cilantro lime rice and black beans.',
    servings: 5,
    prepTime: 35,
    ingredients: [
      { id: 'i45', name: 'Chicken Thighs', weight: 900, costPerGram: 0.014, protein: 0.26, carbs: 0, fat: 0.11, calories: 2.03 },
      { id: 'i46', name: 'Bell Peppers', weight: 400, costPerGram: 0.005, protein: 0.01, carbs: 0.06, fat: 0.003, calories: 0.31 },
      { id: 'i47', name: 'Onion', weight: 300, costPerGram: 0.002, protein: 0.01, carbs: 0.09, fat: 0.001, calories: 0.40 },
      { id: 'i48', name: 'White Rice', weight: 400, costPerGram: 0.002, protein: 0.027, carbs: 0.79, fat: 0.003, calories: 3.65 }
    ],
    dietaryTags: ['High Protein', 'Mexican', 'Meal Prep Friendly'],
    completionRate: 91,
    createdAt: '2024-03-04'
  }
]

export default function MacroKitchen() {
  const [activeTab, setActiveTab] = useState('home')
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [userName, setUserName] = useState('Chef')
  const [darkMode, setDarkMode] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    servings: 4,
    prepTime: 30,
    ingredients: [] as Ingredient[],
    dietaryTags: [] as string[],
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [tagInput, setTagInput] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('macrokitchen-recipes')
    const savedName = localStorage.getItem('macrokitchen-user')
    if (saved) {
      setRecipes(JSON.parse(saved))
    } else {
      setRecipes(initialRecipes)
    }
    if (savedName) setUserName(savedName)
    setTimeout(() => setLoading(false), 800)
  }, [])

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('macrokitchen-recipes', JSON.stringify(recipes))
    }
  }, [recipes, loading])

  useEffect(() => {
    localStorage.setItem('macrokitchen-user', userName)
  }, [userName])

  const filteredRecipes = recipes.filter(r => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         r.dietaryTags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesSearch
  }).sort((a, b) => {
    if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    if (sortBy === 'protein') {
      const aProtein = a.ingredients.reduce((sum, i) => sum + i.protein * i.weight, 0) / a.servings
      const bProtein = b.ingredients.reduce((sum, i) => sum + i.protein * i.weight, 0) / b.servings
      return bProtein - aProtein
    }
    if (sortBy === 'cost') {
      const aCost = a.ingredients.reduce((sum, i) => sum + i.costPerGram * i.weight, 0) / a.servings
      const bCost = b.ingredients.reduce((sum, i) => sum + i.costPerGram * i.weight, 0) / b.servings
      return aCost - bCost
    }
    return 0
  })

  const handleDelete = (id: string) => {
    setDeletingId(id)
    setTimeout(() => {
      setRecipes(recipes.filter(r => r.id !== id))
      setDeletingId(null)
      setToast({message: 'Recipe deleted successfully', type: 'success'})
      setTimeout(() => setToast(null), 3000)
    }, 200)
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.name.trim()) errors.name = 'Recipe name is required'
    if (!formData.description.trim()) errors.description = 'Description is required'
    if (formData.servings < 1) errors.servings = 'Must have at least 1 serving'
    if (formData.ingredients.length === 0) errors.ingredients = 'Add at least one ingredient'
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    const newRecipe: Recipe = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      completionRate: 0,
      createdAt: new Date().toISOString().split('T')[0],
    }
    setRecipes([newRecipe, ...recipes])
    setFormData({ name: '', description: '', servings: 4, prepTime: 30, ingredients: [], dietaryTags: [] })
    setShowAddForm(false)
    setToast({message: 'Recipe added successfully', type: 'success'})
    setTimeout(() => setToast(null), 3000)
  }

  const handleExport = async () => {
    const data = JSON.stringify(recipes, null, 2)
    await navigator.clipboard.writeText(data)
    setToast({message: 'Recipe data copied to clipboard', type: 'success'})
    setTimeout(() => setToast(null), 3000)
  }

  const generateRecipeIdea = async () => {
    setAiLoading(true)
    try {
      const result = await askAI(
        'Generate a healthy meal prep recipe idea with 3-4 ingredients, including macros per gram and estimated cost per gram. Format as: Name|Description|Ingredients (name,weight in grams,cost per gram,protein per gram,carbs per gram,fat per gram,calories per gram)',
        'You are a nutrition expert. Provide concise, accurate data for meal prep recipes.'
      )
      const lines = result.split('\n').filter(l => l.trim())
      if (lines.length > 0) {
        const parts = lines[0].split('|')
        if (parts.length >= 2) {
          setFormData(prev => ({
            ...prev,
            name: parts[0].slice(0, 50),
            description: parts[1].slice(0, 200),
          }))
        }
      }
      setToast({message: 'AI suggestion loaded', type: 'success'})
    } catch (e) {
      setToast({message: 'AI generation failed', type: 'error'})
    } finally {
      setAiLoading(false)
      setTimeout(() => setToast(null), 3000)
    }
  }

  const addTag = () => {
    if (tagInput.trim() && !formData.dietaryTags.includes(tagInput.trim())) {
      setFormData({...formData, dietaryTags: [...formData.dietaryTags, tagInput.trim()]})
      setTagInput('')
    }
  }

  const removeTag = (tag: string) => {
    setFormData({...formData, dietaryTags: formData.dietaryTags.filter(t => t !== tag)})
  }

  return (
    <div className={cn("min-h-screen aurora-bg", darkMode ? "dark" : "")}>
      <div className="relative z-10">
        <nav className="sticky top-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14">
              <div className="flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-emerald-400" />
                <span className="text-lg font-bold text-white">MacroKitchen</span>
              </div>
              <div className="flex items-center gap-1">
                {[
                  { id: 'home', label: 'Home', icon: Home },
                  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                  { id: 'settings', label: 'Settings', icon: Settings },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                      activeTab === tab.id
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {activeTab === 'home' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-1">Recipe Collection</h1>
                  <p className="text-white/60">Manage your meal prep recipes with macro tracking</p>
                </div>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold rounded-lg shadow-lg shadow-emerald-500/25 hover:from-emerald-500 hover:to-cyan-500 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Recipe
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search recipes by name, description, or tags..."
                    className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none transition-colors"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-white/40" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:border-emerald-400 focus:outline-none"
                  >
                    <option value="date" className="bg-slate-900">Sort by Date</option>
                    <option value="protein" className="bg-slate-900">Sort by Protein</option>
                    <option value="cost" className="bg-slate-900">Sort by Cost</option>
                  </select>
                </div>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-64 bg-white/5 rounded-xl skeleton" />
                  ))}
                </div>
              ) : filteredRecipes.length === 0 ? (
                <div className="text-center py-16 bg-white/5 rounded-2xl border border-white/10">
                  <ChefHat className="w-12 h-12 text-white/20 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">No recipes found</h3>
                  <p className="text-white/50 mb-4">Try adjusting your search or add your first recipe</p>
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="px-4 py-2 bg-emerald-500/20 text-emerald-300 rounded-lg hover:bg-emerald-500/30 transition-colors"
                  >
                    Add your first recipe
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRecipes.map((recipe) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      onDelete={handleDelete}
                      isDeleting={deletingId === recipe.id}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'dashboard' && (
            <div className="animate-fade-in">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
                <p className="text-white/60">Track your nutrition goals and meal prep metrics</p>
              </div>
              <DashboardStats recipes={recipes} />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl animate-fade-in">
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
                <p className="text-white/60">Manage your preferences and data</p>
              </div>

              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Profile</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-white/70 mb-2">Display Name</label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="e.g., Chef Alex"
                        className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:border-emerald-400 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {darkMode ? <Moon className="w-5 h-5 text-emerald-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
                      <span className="text-white">Dark Mode</span>
                    </div>
                    <button
                      onClick={() => setDarkMode(!darkMode)}
                      className={cn(
                        "w-12 h-6 rounded-full transition-colors relative",
                        darkMode ? "bg-emerald-500" : "bg-white/20"
                      )}
                    >
                      <span className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                        darkMode ? "left-7" : "left-1"
                      )} />
                    </button>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Data</h3>
                  <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Export Data to Clipboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        {showAddForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slide-up">
              <div className="sticky top-0 bg-slate-900 border-b border-white/10 p-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Add New Recipe</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={generateRecipeIdea}
                    disabled={aiLoading}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-purple-500/20 text-purple-300 rounded-lg hover:bg-purple-500/30 transition-colors disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    Generate Idea with AI
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-white mb-2">Recipe Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="e.g., Grilled Chicken Bowl"
                      className={cn(
                        "w-full px-4 py-2 bg-white/5 border rounded-lg text-white focus:outline-none transition-colors",
                        formErrors.name ? "border-red-500" : "border-white/20 focus:border-emerald-400"
                      )}
                    />
                    {formErrors.name && <p className="mt-1 text-sm text-red-400">{formErrors.name}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-white mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="e.g., A healthy high-protein meal perfect for post-workout recovery..."
                      rows={3}
                      className={cn(
                        "w-full px-4 py-2 bg-white/5 border rounded-lg text-white focus:outline-none transition-colors resize-none",
                        formErrors.description ? "border-red-500" : "border-white/20 focus:border-emerald-400"
                      )}
                    />
                    {formErrors.description && <p className="mt-1 text-sm text-red-400">{formErrors.description}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Servings</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.servings}
                      onChange={(e) => setFormData({...formData, servings: parseInt(e.target.value) || 1})}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:border-emerald-400 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Prep Time (minutes)</label>
                    <input
                      type="number"
                      min="1"
                      value={formData.prepTime}
                      onChange={(e) => setFormData({...formData, prepTime: parseInt(e.target.value) || 1})}
                      className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:border-emerald-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Dietary Tags</label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                      placeholder="e.g., High Protein"
                      className="flex-1 px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-white focus:border-emerald-400 focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={addTag}
                      className="px-4 py-2 bg-emerald-500/20 text-emerald-300 rounded-lg hover:bg-emerald-500/30 transition-colors"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.dietaryTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="hover:text-emerald-100"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <IngredientForm
                  ingredients={formData.ingredients}
                  onChange={(ingredients) => setFormData({...formData, ingredients})}
                />
                {formErrors.ingredients && <p className="text-sm text-red-400">{formErrors.ingredients}</p>}

                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 px-4 py-2 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold rounded-lg hover:from-emerald-500 hover:to-cyan-500 transition-all"
                  >
                    Save Recipe
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {toast && (
          <div className={cn(
            "fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg animate-slide-up z-50",
            toast.type === 'success' ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
          )}>
            {toast.message}
          </div>
        )}
      </div>
    </div>
  )
}