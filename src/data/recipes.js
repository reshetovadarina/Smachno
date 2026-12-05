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

export const recipesList = [
  {
    id: 1,
    title: 'Сирники з ягідним соусом',
    category: 'Сніданок',
    cookingTime: 35,
    ingredientsCount: 9,
    image: imgSyrnyky,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Кисломолочний сир', amountPerPortion: 125, unit: 'г' },
      { id: 2, name: 'Яйце куряче', amountPerPortion: 0.5, unit: 'шт.' },
      { id: 3, name: 'Борошно пшеничне', amountPerPortion: 15, unit: 'г' },
      { id: 4, name: 'Цукор', amountPerPortion: 10, unit: 'г' },
      { id: 5, name: 'Ванільний цукор', amountPerPortion: 2, unit: 'г' },
      { id: 6, name: 'Дрібка солі', amountPerPortion: 1, unit: 'г' },
      { id: 7, name: 'Олія для смаження', amountPerPortion: 5, unit: 'мл' },
      { id: 8, name: 'Свіжі або заморожені ягоди', amountPerPortion: 50, unit: 'г' },
      { id: 9, name: 'Мед для соусу', amountPerPortion: 10, unit: 'г' }
    ],
    steps: [
      'Розімніть сир виделкою або протріть через сито, щоб не було грудочок.',
      'Додайте яйця, цукор, ванільний цукор і дрібку солі. Перемішайте.',
      'Всипте борошно й замісіть м’яке тісто, яке трохи липне до рук.',
      'Сформуйте сирники, обваляйте в борошні й обсмажте на середньому вогні по 3–4 хв з кожного боку.',
      'Для соусу прогрійте ягоди з медом 5 хв. Подавайте сирники теплими з соусом.'
    ]
  },
  {
    id: 2,
    title: 'Український борщ з пампушками',
    category: 'Обід',
    cookingTime: 90,
    ingredientsCount: 9,
    image: imgBorshch,
    isVegetarian: false,
    ingredients: [
      { id: 1, name: 'Свинячі реберця', amountPerPortion: 125, unit: 'г' },
      { id: 2, name: 'Буряк червоний', amountPerPortion: 75, unit: 'г' },
      { id: 3, name: 'Картопля', amountPerPortion: 100, unit: 'г' },
      { id: 4, name: 'Капуста білокачанна', amountPerPortion: 80, unit: 'г' },
      { id: 5, name: 'Морква', amountPerPortion: 30, unit: 'г' },
      { id: 6, name: 'Цибуля ріпчаста', amountPerPortion: 30, unit: 'г' },
      { id: 7, name: 'Томатна паста', amountPerPortion: 15, unit: 'г' },
      { id: 8, name: 'Часник', amountPerPortion: 1, unit: 'зуб.' },
      { id: 9, name: 'Сметана для подачі', amountPerPortion: 25, unit: 'г' }
    ],
    steps: [
      'Залийте м’ясо холодною водою, доведіть до кипіння, зніміть піну та варіть бульйон 50 хв.',
      'Наріжте картоплю кубиками, нашаткуйте капусту та натріть буряк із морквою на тертці.',
      'Обсмажте цибулю, моркву та буряк на сковороді з томатною пастою протягом 10 хв.',
      'Додайте в бульйон картоплю, через 10 хв — капусту та бурякову засмажку. Варіть ще 15 хв.',
      'Заправте борщ розтертим часником із сіллю, дайте настоятися 15 хв і подавайте зі сметаною та пампушками.'
    ]
  },
  {
    id: 3,
    title: 'Салат з авокадо та кіноа',
    category: 'Вечеря',
    cookingTime: 20,
    ingredientsCount: 7,
    image: imgSalad,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Кіноа сухе', amountPerPortion: 50, unit: 'г' },
      { id: 2, name: 'Авокадо стигле', amountPerPortion: 0.5, unit: 'шт.' },
      { id: 3, name: 'Томати чері', amountPerPortion: 75, unit: 'г' },
      { id: 4, name: 'Огірок свіжий', amountPerPortion: 50, unit: 'г' },
      { id: 5, name: 'Мікс салатного листя', amountPerPortion: 35, unit: 'г' },
      { id: 6, name: 'Оливкова олія', amountPerPortion: 15, unit: 'мл' },
      { id: 7, name: 'Сік лимона', amountPerPortion: 10, unit: 'мл' }
    ],
    steps: [
      'Добре промийте кіноа та відваріть у підсоленій воді 12–15 хв до готовності, потім остудіть.',
      'Наріжте стигле авокадо та свіжий огірок кубиками, а томати чері розріжте навпіл.',
      'Викладіть на тарілку мікс салатного листя, тепле або охолоджене кіноа та нарізані овочі.',
      'Змішайте оливкову олію, свіжий лимонний сік, сіль і чорний перець для заправки.',
      'Полийте салат заправкою перед подачею та обережно перемішайте.'
    ]
  },
  {
    id: 4,
    title: 'Шарлотка з яблуками та корицею',
    category: 'Десерт',
    cookingTime: 50,
    ingredientsCount: 6,
    image: imgCharlotte,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Яблука кислі', amountPerPortion: 100, unit: 'г' },
      { id: 2, name: 'Яйце куряче', amountPerPortion: 1, unit: 'шт.' },
      { id: 3, name: 'Борошно пшеничне', amountPerPortion: 40, unit: 'г' },
      { id: 4, name: 'Цукор', amountPerPortion: 35, unit: 'г' },
      { id: 5, name: 'Кориця мелена', amountPerPortion: 1, unit: 'г' },
      { id: 6, name: 'Вершкове масло для форми', amountPerPortion: 5, unit: 'г' }
    ],
    steps: [
      'Очистьте яблука від серцевини, наріжте тонкими скибочками та посипте меленою корицею.',
      'Збийте яйця з цукром міксером протягом 5–7 хв до пишної світлої піни.',
      'Обережно вмішайте просіяне борошно лопаткою рухами знизу вгору.',
      'Викладіть яблука у змащену маслом форму та залийте бісквітним тістом.',
      'Випікайте у розігрітій до 180 °C духовці 35–40 хв до золотистої скоринки.'
    ]
  },
  {
    id: 5,
    title: 'Вівсянка з карамелізованим бананом',
    category: 'Сніданок',
    cookingTime: 15,
    ingredientsCount: 5,
    image: imgOatmeal,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Вівсяні пластівці', amountPerPortion: 60, unit: 'г' },
      { id: 2, name: 'Молоко або рослинний напій', amountPerPortion: 180, unit: 'мл' },
      { id: 3, name: 'Банан', amountPerPortion: 1, unit: 'шт.' },
      { id: 4, name: 'Вершкове масло', amountPerPortion: 10, unit: 'г' },
      { id: 5, name: 'Кленовий сироп або мед', amountPerPortion: 15, unit: 'г' }
    ],
    steps: [
      'Залийте вівсяні пластівці молоком або водою у сотейнику та доведіть до кипіння.',
      'Зменште вогонь і варіть кашу 5–7 хв, періодично помішуючи до кремової текстури.',
      'Розріжте банан уздовж або кружальцями та обсмажте на вершковому маслі з медом по 2 хв з кожного боку.',
      'Перекладіть готову кашу в миску, зверху викладіть гарячий карамелізований банан і подавайте.'
    ]
  },
  {
    id: 6,
    title: 'Крем-суп із запеченого гарбуза',
    category: 'Обід',
    cookingTime: 40,
    ingredientsCount: 7,
    image: imgPumpkinSoup,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'М’якоть гарбуза', amountPerPortion: 200, unit: 'г' },
      { id: 2, name: 'Картопля', amountPerPortion: 50, unit: 'г' },
      { id: 3, name: 'Морква', amountPerPortion: 40, unit: 'г' },
      { id: 4, name: 'Цибуля ріпчаста', amountPerPortion: 30, unit: 'г' },
      { id: 5, name: 'Вершки 20%', amountPerPortion: 50, unit: 'мл' },
      { id: 6, name: 'Оливкова олія', amountPerPortion: 10, unit: 'мл' },
      { id: 7, name: 'Гарбузове насіння для подачі', amountPerPortion: 10, unit: 'г' }
    ],
    steps: [
      'Наріжте очищений гарбуз, картоплю та моркву великими шматками, збризніть олією та запікайте 25 хв при 200 °C.',
      'Обсмажте дрібно нарізану цибулю в каструлі до прозорості.',
      'Перекладіть запечені овочі в каструлю, залийте гарячим овочевим бульйоном або водою та проваріть 5 хв.',
      'Збийте суп занурювальним блендером до однорідної шовковистої консистенції, влийте вершки та прогрійте.',
      'Подавайте суп гарячим, прикрасивши гарбузовим насінням.'
    ]
  },
  {
    id: 7,
    title: 'Запечений лосось зі спаржею',
    category: 'Вечеря',
    cookingTime: 30,
    ingredientsCount: 6,
    image: imgSalmon,
    isVegetarian: false,
    ingredients: [
      { id: 1, name: 'Філе лосося', amountPerPortion: 160, unit: 'г' },
      { id: 2, name: 'Спаржа зелена', amountPerPortion: 100, unit: 'г' },
      { id: 3, name: 'Оливкова олія', amountPerPortion: 10, unit: 'мл' },
      { id: 4, name: 'Лимон', amountPerPortion: 20, unit: 'г' },
      { id: 5, name: 'Часник', amountPerPortion: 1, unit: 'зуб.' },
      { id: 6, name: 'Сіль та перець за смаком', amountPerPortion: 2, unit: 'г' }
    ],
    steps: [
      'Промокніть філе лосося паперовим рушником, натріть сіллю, перцем та збризніть оливковою олією.',
      'Відламайте жорсткі кінчики у зеленої спаржі та викладіть її на деко поруч із рибою.',
      'Додайте тонкі кружальця лимона та подрібнений часник зверху на філе.',
      'Запікайте у розігрітій до 190 °C духовці 15–18 хв, щоб риба залишилася ніжною та соковитою.'
    ]
  },
  {
    id: 8,
    title: 'Львівський сирник у шоколадній глазурі',
    category: 'Десерт',
    cookingTime: 65,
    ingredientsCount: 7,
    image: imgLvivCheesecake,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Кисломолочний сир жирний', amountPerPortion: 150, unit: 'г' },
      { id: 2, name: 'Яйце куряче', amountPerPortion: 0.75, unit: 'шт.' },
      { id: 3, name: 'Цукор', amountPerPortion: 30, unit: 'г' },
      { id: 4, name: 'Вершкове масло', amountPerPortion: 25, unit: 'г' },
      { id: 5, name: 'Манна крупа', amountPerPortion: 10, unit: 'г' },
      { id: 6, name: 'Родзинки', amountPerPortion: 15, unit: 'г' },
      { id: 7, name: 'Чорний шоколад для глазурі', amountPerPortion: 20, unit: 'г' }
    ],
    steps: [
      'Перетріть жирний сир блендером або через сито до гладкої пастоподібної маси.',
      'Збийте жовтки з цукром, додайте м’яке масло, манку, родзинки та з’єднайте з сиром.',
      'Окремо збийте білки до стійких піків і обережно введіть у сирну масу.',
      'Випікайте у формі 45–50 хв при 175 °C, після чого повністю остудіть сирник.',
      'Розтопіть чорний шоколад із ложкою масла та полийте охолоджений сирник глазур’ю.'
    ]
  },
  {
    id: 9,
    title: 'Шакшука з фетою та свіжою зеленню',
    category: 'Сніданок',
    cookingTime: 25,
    ingredientsCount: 7,
    image: imgShakshuka,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Яйце куряче', amountPerPortion: 2, unit: 'шт.' },
      { id: 2, name: 'Томати у власному соку', amountPerPortion: 150, unit: 'г' },
      { id: 3, name: 'Перець болгарський', amountPerPortion: 50, unit: 'г' },
      { id: 4, name: 'Цибуля ріпчаста', amountPerPortion: 35, unit: 'г' },
      { id: 5, name: 'Сир фета', amountPerPortion: 30, unit: 'г' },
      { id: 6, name: 'Оливкова олія', amountPerPortion: 10, unit: 'мл' },
      { id: 7, name: 'Кінза та петрушка', amountPerPortion: 10, unit: 'г' }
    ],
    steps: [
      'Обсмажте нарізану цибулю та болгарський перець на оливковій олії 5–7 хв до м’якості.',
      'Додайте подрібнені томати у власному соку, сіль, перець і тушкуйте соус 8 хв до загустіння.',
      'Зробіть ложкою заглиблення в соусі та обережно вбийте туди яйця.',
      'Накрийте сковороду кришкою і готуйте 4–5 хв, поки білок схопиться, а жовток залишиться рідким.',
      'Посипте готову шакшуку розкришеною фетою та свіжою зеленню.'
    ]
  },
  {
    id: 10,
    title: 'Карпатський банош із бринзою та шкварками',
    category: 'Обід',
    cookingTime: 45,
    ingredientsCount: 6,
    image: imgBanosh,
    isVegetarian: false,
    ingredients: [
      { id: 1, name: 'Кукурудзяна крупа дрібна', amountPerPortion: 70, unit: 'г' },
      { id: 2, name: 'Сметана домашня', amountPerPortion: 150, unit: 'г' },
      { id: 3, name: 'Вода або молоко', amountPerPortion: 100, unit: 'мл' },
      { id: 4, name: 'Бринза овеча', amountPerPortion: 45, unit: 'г' },
      { id: 5, name: 'Підчеревина або сало для шкварок', amountPerPortion: 40, unit: 'г' },
      { id: 6, name: 'Сіль за смаком', amountPerPortion: 2, unit: 'г' }
    ],
    steps: [
      'Змішайте домашню сметану з водою або молоком у каструлі з товстим дном і доведіть до легкого кипіння.',
      'Тонкою цівкою всипайте кукурудзяну крупу, безперервно помішуючи дерев’яною ложкою.',
      'Варіть банош на слабкому вогні 15–20 хв до моменту, поки на поверхні не з’являться краплі масла.',
      'Паралельно обсмажте нарізану підчеревину на сухій сковороді до хрустких золотистих шкварок.',
      'Викладіть гарячий банош на тарілку, зверху додайте розкришену овечу бринзу та шкварки.'
    ]
  },
  {
    id: 11,
    title: 'Паста з грибами у вершковому соусі',
    category: 'Вечеря',
    cookingTime: 25,
    ingredientsCount: 6,
    image: imgPasta,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Паста тальятеле або фетучіні', amountPerPortion: 100, unit: 'г' },
      { id: 2, name: 'Печериці свіжі', amountPerPortion: 100, unit: 'г' },
      { id: 3, name: 'Вершки 20%', amountPerPortion: 80, unit: 'мл' },
      { id: 4, name: 'Пармезан тертий', amountPerPortion: 20, unit: 'г' },
      { id: 5, name: 'Часник', amountPerPortion: 1, unit: 'зуб.' },
      { id: 6, name: 'Вершкове масло', amountPerPortion: 10, unit: 'г' }
    ],
    steps: [
      'Відваріть пасту у великій кількості підсоленої води до стану al dente згідно з інструкцією.',
      'Наріжте печериці пластинками й обсмажте на вершковому маслі з часником до рум’яності.',
      'Влийте в сковороду до грибів вершки, доведіть до кипіння та проваріть 3 хв.',
      'Перекладіть пасту в соус, додайте тертий пармезан, перемішайте та одразу подавайте.'
    ]
  },
  {
    id: 12,
    title: 'Медовик зі сметанним кремом та горіхами',
    category: 'Десерт',
    cookingTime: 80,
    ingredientsCount: 7,
    image: imgMedovik,
    isVegetarian: true,
    ingredients: [
      { id: 1, name: 'Борошно пшеничне', amountPerPortion: 60, unit: 'г' },
      { id: 2, name: 'Мед натуральний', amountPerPortion: 25, unit: 'г' },
      { id: 3, name: 'Вершкове масло', amountPerPortion: 20, unit: 'г' },
      { id: 4, name: 'Яйце куряче', amountPerPortion: 0.5, unit: 'шт.' },
      { id: 5, name: 'Сметана 25% для крему', amountPerPortion: 90, unit: 'г' },
      { id: 6, name: 'Цукрова пудра', amountPerPortion: 25, unit: 'г' },
      { id: 7, name: 'Волоські горіхи', amountPerPortion: 15, unit: 'г' }
    ],
    steps: [
      'Розтопіть на водяній бані мед, масло та цукор, додайте соду, зніміть з вогню та вмішайте яйця й борошно.',
      'Розділіть тісто на 6–8 частин, тонко розкачайте кожен корж і випікайте по 4–5 хв при 180 °C.',
      'Збийте густу охолоджену сметану з цукровою пудрою до пишного крему.',
      'Змастіть кожен корж кремом, обсипте торт крихтою з обрізків і подрібненими волоськими горіхами.',
      'Залиште медовик у холодильнику мінімум на 4 години для просочення.'
    ]
  }
]
