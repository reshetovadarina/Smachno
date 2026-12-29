export const categoryOptions = [
  { label: 'Сніданок', value: 'Сніданок' },
  { label: 'Обід', value: 'Обід' },
  { label: 'Вечеря', value: 'Вечеря' },
  { label: 'Десерт', value: 'Десерт' }
]

export const RECIPE_OF_DAY_ID = '53311'
export const THEME_STORAGE_KEY = 'smachno-theme'
export const PORTIONS_STORAGE_KEY = 'smachno-portions'
export const FAVORITES_STORAGE_KEY = 'smachno-favorites'
export const VIEW_MODE_STORAGE_KEY = 'smachno-view-mode'
export const PAGE_STORAGE_KEY = 'smachno-active-page'
export const CUSTOM_RECIPES_STORAGE_KEY = 'smachno-custom-recipes'
export const DRAFT_STORAGE_KEY = 'smachno-add-recipe-draft'
export const OPENED_RECIPE_STORAGE_KEY = 'smachno-opened-recipe-id'
export const THEME_KEY = Symbol('theme')
export const DEFAULT_PORTIONS = 2
export const CATEGORY_BADGE_CLASSES = {
  Сніданок: 'type-breakfast',
  Обід: 'type-lunch',
  Вечеря: 'type-dinner',
  Десерт: 'type-dessert'
}

export const getCategoryBadgeClass = (category) =>
  CATEGORY_BADGE_CLASSES[category] || 'type-breakfast'
