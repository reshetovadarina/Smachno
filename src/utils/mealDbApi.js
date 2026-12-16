const CATEGORY_MAP = {
  Breakfast: 'Сніданок',
  Starter: 'Сніданок',
  Dessert: 'Десерт',
  Side: 'Обід',
  Pasta: 'Обід',
  Vegetarian: 'Обід',
  Vegan: 'Обід',
  Beef: 'Вечеря',
  Chicken: 'Вечеря',
  Pork: 'Вечеря',
  Seafood: 'Вечеря',
  Lamb: 'Вечеря',
  Goat: 'Вечеря',
  Miscellaneous: 'Вечеря'
}

const parseMeasure = (rawMeasure) => {
  const cleaned = String(rawMeasure || '').trim()
  if (!cleaned) return { amountPerPortion: 1, unit: 'за смаком' }

  const match = cleaned.match(/^([\d./]+)\s*(.*)$/)
  if (match) {
    let amount = 1
    if (match[1].includes('/')) {
      const [num, den] = match[1].split('/').map(Number)
      if (num && den) amount = Number((num / den).toFixed(2))
    } else {
      amount = Number(match[1]) || 1
    }
    return {
      amountPerPortion: amount,
      unit: match[2].trim() || 'шт.'
    }
  }

  return { amountPerPortion: 1, unit: cleaned }
}

const mapMealToRecipe = (meal) => {
  const ingredients = []

  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim()
    const measure = meal[`strMeasure${i}`]?.trim()

    if (name) {
      const { amountPerPortion, unit } = parseMeasure(measure)
      ingredients.push({
        id: i,
        name,
        amountPerPortion,
        unit
      })
    }
  }

  const steps = String(meal.strInstructions || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 3 && !/^step\s*\d+/i.test(line))

  return {
    id: meal.idMeal,
    title: meal.strMeal,
    category: CATEGORY_MAP[meal.strCategory] || 'Вечеря',
    cookingTime: Math.max(15, Math.min(90, steps.length * 10 || 30)),
    ingredientsCount: ingredients.length,
    image: meal.strMealThumb || '',
    isVegetarian: meal.strCategory === 'Vegetarian' || meal.strCategory === 'Vegan',
    ingredients,
    steps: steps.length > 0 ? steps : ['Підготуйте інгредієнти та приготуйте страву до готовності.']
  }
}
export async function fetchRecipesFromApi(searchQuery = '') {
  const encodedQuery = encodeURIComponent(String(searchQuery).trim())
  const response = await fetch(
    'https://www.themealdb.com/api/json/v1/1/search.php?s=' + encodedQuery
  )

  if (!response.ok) {
    throw new Error('Сервер відповів помилкою ' + response.status)
  }

  const data = await response.json()
  const meals = data.meals || []
  return meals.map(mapMealToRecipe)
}
export async function fetchRecipeById(id) {
  const cleanId = encodeURIComponent(String(id || '').trim())
  if (!cleanId) return null

  const response = await fetch(`https://themealdb.com{cleanId}`)

  if (!response.ok) {
    throw new Error('Сервер відповів помилкою ' + response.status)
  }

  const data = await response.json()
  const meal = Array.isArray(data.meals) ? data.meals[0] : null
  return meal ? mapMealToRecipe(meal) : null
}
