# Smachno

A culinary web application for searching, viewing, saving, and creating recipes with dynamic portion recalculation and a built-in cooking timer.

## Features
- **Recipe Catalog & Search**: Fetches dishes from the external TheMealDB API, supports instant search by title (persisting filters in URL query parameters), and filters by category.
- **Recipe Details & Portion Calculator**: Dedicated recipe page (`/recipe/:id`) with automatic ingredient recalculation based on the selected number of servings and a built-in cooking timer.
- **Add & Delete Custom Recipes**: Create new recipes via a validated form (`/add`), store them in `localStorage`, and delete custom entries.
- **Favorites**: Save favorite dishes on a dedicated page (`/favorites`) with a live counter badge in the navigation bar.
- **Light & Dark Themes**: Toggle between color themes with user preference saved in `localStorage`.

## Tech Stack
- **Vue 3** (`<script setup>`, Composition API, custom composables)
- **Vue Router 4** (client-side routing and URL query parameters)
- **TanStack Query** (API request caching, `useQuery`, `useMutation`, `invalidateQueries`)
- **Vite** (build tool and local dev server)
- **HTML5, CSS3, JavaScript (ES6+ modules)**
- **TheMealDB API** (public recipe data source)

## Project Structure
```text
smachno/
├── index.html                                    # Main HTML entry page where the Vue app mounts
├── package.json                                  # Project dependencies and npm scripts for dev and build
├── vite.config.js                                # Vite bundler configuration
└── src/
    ├── main.js                                   # App entry point: initializes Vue, Router, TanStack Query, and global styles
    ├── main.css                                  # Global styles, typography, and CSS variables for light and dark themes
    ├── App.vue                                   # Root component containing the navigation bar and <RouterView>
    ├── api/
    │   └── myRecipes.js                          # Async CRUD operations for custom recipes stored in localStorage
    ├── router/
    │   └── index.js                              # Route definitions (/, /favorites, /add, /recipe/:id, and 404 page)
    ├── views/
    │   ├── HomeView.vue                          # Home page with Recipe of the Day, search, filters, catalog, and widgets
    │   ├── FavoritesView.vue                     # Page displaying saved favorite recipes
    │   ├── AddRecipeView.vue                     # Page with the form to create a new recipe
    │   ├── RecipeDetailsView.vue                 # Detailed recipe view fetched by the :id route parameter
    │   └── NotFoundView.vue                      # Custom 404 page for non-existent routes
    ├── composables/
    │   ├── useRecipes.js                         # Manages recipe lists, caching via useQuery, and mutations
    │   ├── useRecipeFilters.js                   # Filters recipes by title and category with URL query parameter sync
    │   ├── useFavorites.js                       # Adds and removes recipes from favorites in localStorage
    │   ├── usePortions.js                        # Controls serving size and recalculates ingredient quantities
    │   ├── useTheme.js                           # Handles switching between light and dark themes
    │   └── useTimer.js                           # Cooking timer logic
    ├── utils/
    │   ├── fetchJson.js                          # Fetch wrapper with response status validation and AbortSignal support
    │   ├── mealDbApi.js                          # TheMealDB API requests and data mapping utilities
    │   └── validation.js                         # Input and localStorage data validation helpers
    ├── data/
    │   ├── constants.js                          # localStorage keys and app-wide constants
    │   └── recipes.js                            # Initial starter recipes dataset
    └── components/                               # Reusable UI components (navbar, cards, filters, form, details, buttons)
```

**Why can't you just double-click `index.html` to open it?**  
This application is built using **ES modules** (`<script type="module">`) and Single File Components (`.vue`), which require compilation via **Vite**. Opening the file directly over the `file://` protocol causes the browser to block ES module imports due to CORS security policies, and browsers cannot natively parse `.vue` files without a local server.

## API Key Note

This project uses the free public test key **`1`** in the **TheMealDB API** base URL (`https://themealdb.com`).  
This key is an openly documented demo key provided by the API authors for educational and non-commercial projects. It is not tied to any paid account or personal credentials, making it completely safe to keep directly in client-side code inside a public repository.

