import imgSyrnyky from '../images/syrnyky.jpg'
import imgBorshch from '../images/borshch.jpg'
import imgSalad from '../images/salad.jpg'
import imgCharlotte from '../images/charlotte.jpg'
import imgOatmeal from '../images/oatmeal.jpg'
import imgPumpkinSoup from '../images/pumpkin-soup.jpg'
import imgSalmon from '../images/salmon.jpg'
import imgLvivCheesecake from '../images/lviv-cheesecake.jpg'
import imgShakshuka from '../images/shakshuka.jpg'
import imgBanosh from '../images/banosh.jpg'
import imgPasta from '../images/pasta.jpg'
import imgMedovik from '../images/medovik.jpg'

export const RECIPE_OF_DAY_ID = 1

export const initialIngredients = [
  { id: 1, name: 'Кисломолочний сир', amountPerPortion: 125, unit: 'г' },
  { id: 2, name: 'Яйце куряче', amountPerPortion: 0.5, unit: 'шт.' },
  { id: 3, name: 'Борошно пшеничне', amountPerPortion: 15, unit: 'г' },
  { id: 4, name: 'Цукор', amountPerPortion: 10, unit: 'г' },
  { id: 5, name: 'Ванільний цукор', amountPerPortion: 2, unit: 'г' },
  { id: 6, name: 'Дрібка солі', amountPerPortion: 1, unit: 'г' },
  { id: 7, name: 'Олія для смаження', amountPerPortion: 5, unit: 'мл' },
  { id: 8, name: 'Свіжі або заморожені ягоди', amountPerPortion: 50, unit: 'г' },
  { id: 9, name: 'Мед для соусу', amountPerPortion: 10, unit: 'г' }
]

export const initialSteps = [
  'Розімніть сир виделкою або протріть через сито, щоб не було грудочок.',
  'Додайте яйця, цукор, ванільний цукор і дрібку солі. Перемішайте.',
  'Всипте борошно й замісіть м’яке тісто, яке трохи липне до рук.',
  'Сформуйте сирники, обваляйте в борошні й обсмажте на середньому вогні по 3–4 хв з кожного боку.',
  'Для соусу прогрійте ягоди з медом 5 хв. Подавайте сирники теплими з соусом.'
]

export const recipesList = [
  {
    id: 1,
    title: 'Сирники з ягідним соусом',
    category: 'Сніданок',
    cookingTime: 35,
    ingredientsCount: initialIngredients.length,
    image: imgSyrnyky,
    isVegetarian: true
  },
  {
    id: 2,
    title: 'Український борщ з пампушками',
    category: 'Обід',
    cookingTime: 90,
    ingredientsCount: 12,
    image: imgBorshch,
    isVegetarian: false
  },
  {
    id: 3,
    title: 'Салат з авокадо та кіноа',
    category: 'Вечеря',
    cookingTime: 20,
    ingredientsCount: 7,
    image: imgSalad,
    isVegetarian: true
  },
  {
    id: 4,
    title: 'Шарлотка з яблуками та корицею',
    category: 'Десерт',
    cookingTime: 50,
    ingredientsCount: 6,
    image: imgCharlotte,
    isVegetarian: true
  },
  {
    id: 5,
    title: 'Вівсянка з карамелізованим бананом',
    category: 'Сніданок',
    cookingTime: 15,
    ingredientsCount: 5,
    image: imgOatmeal,
    isVegetarian: true
  },
  {
    id: 6,
    title: 'Крем-суп із запеченого гарбуза',
    category: 'Обід',
    cookingTime: 40,
    ingredientsCount: 8,
    image: imgPumpkinSoup,
    isVegetarian: true
  },
  {
    id: 7,
    title: 'Запечений лосось зі спаржею',
    category: 'Вечеря',
    cookingTime: 30,
    ingredientsCount: 6,
    image: imgSalmon,
    isVegetarian: false
  },
  {
    id: 8,
    title: 'Львівський сирник у шоколадній глазурі',
    category: 'Десерт',
    cookingTime: 65,
    ingredientsCount: 10,
    image: imgLvivCheesecake,
    isVegetarian: true
  },
  {
    id: 9,
    title: 'Шакшука з фетою та свіжою зеленню',
    category: 'Сніданок',
    cookingTime: 25,
    ingredientsCount: 8,
    image: imgShakshuka,
    isVegetarian: true
  },
  {
    id: 10,
    title: 'Карпатський банош із бринзою та шкварками',
    category: 'Обід',
    cookingTime: 45,
    ingredientsCount: 7,
    image: imgBanosh,
    isVegetarian: false
  },
  {
    id: 11,
    title: 'Паста з грибами у вершковому соусі',
    category: 'Вечеря',
    cookingTime: 25,
    ingredientsCount: 8,
    image: imgPasta,
    isVegetarian: true
  },
  {
    id: 12,
    title: 'Медовик зі сметанним кремом та горіхами',
    category: 'Десерт',
    cookingTime: 80,
    ingredientsCount: 11,
    image: imgMedovik,
    isVegetarian: true
  }
]
