# Smachno

A culinary web application for searching, viewing, saving, and creating recipes with dynamic portion recalculation and a built-in cooking timer.

## Features
- **Recipe Catalog & Search**: Fetches dishes from the external TheMealDB API, supports debounced search by title (synced with URL query parameters), category filtering, and Grid/List view modes.
- **Recipe of the Day**: Loads a featured dish from the backend by `idMeal` with automatic fallback to available recipes and one-click navigation.
- **Recipe Details & Portion Calculator**: Dedicated recipe page (`/recipe/:id`) with automatic ingredient recalculation based on serving size, a built-in cooking timer, and smart TanStack Query caching (`enabled: !isCustom`).
- **Add & Delete Custom Recipes**: Create new recipes via a validated form (`/add`) with submit button locking (`isPending`), stored in `localStorage` via async CRUD operations, and delete custom entries.
- **Favorites**: Save favorite dishes on a dedicated page (`/favorites`) managed via a global Pinia store with `localStorage` persistence and a live counter badge in the navbar.
- **Light & Dark Themes + Responsive Design**: Theme switching via Vue `provide`/`inject` with fallback defaults, plus a mobile-friendly adaptive layout with a burger navigation menu.

## Tech Stack
- **Vue 3** (`<script setup>`, Composition API, `provide`/`inject`, custom composables)
- **Pinia** (global state management for favorites and search filters)
- **TanStack Query (`@tanstack/vue-query`)** (API request caching, `useQuery`, `useMutation`, `invalidateQueries`, `AbortSignal`)
- **Vue Router 4** (client-side routing with route-level lazy loading)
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
    ├── main.js                                   # App entry point: initializes Vue, Pinia, Router, TanStack Query, and global styles
    ├── main.css                                  # Global styles, typography, shared empty-state classes, and theme CSS variables
    ├── App.vue                                   # Root shell providing theme state via provide/inject and rendering AppNavbar + RouterView
    ├── api/
    │   └── myRecipes.js                          # Async CRUD operations for custom recipes stored in localStorage
    ├── stores/
    │   ├── favorites.js                          # Pinia store managing favorite recipe IDs with localStorage persistence
    │   └── filters.js                            # Pinia store managing shared search query, debounced query, and category filter
    ├── router/
    │   └── index.js                              # Route definitions with lazy loading (/, /favorites, /add, /recipe/:id, and 404 page)
    ├── views/
    │   ├── HomeView.vue                          # Home page with Recipe of the Day banner, filters, Grid/List switcher, and catalog
    │   ├── FavoritesView.vue                     # Page displaying saved favorite recipes
    │   ├── AddRecipeView.vue                     # Page with the form to create a new recipe
    │   ├── RecipeDetailsView.vue                 # Detailed recipe view with TanStack Query caching and custom recipe check
    │   └── NotFoundView.vue                      # Custom 404 page for non-existent routes
    ├── composables/
    │   ├── useRecipes.js                         # Manages API and custom recipe queries/mutations via TanStack Query
    │   ├── useRecipeFilters.js                   # Syncs Pinia filter store with URL query parameters and formats result counts
    │   ├── useRecipeNavigation.js                # Shared navigation helper for opening recipe detail pages
    │   ├── usePortions.js                        # Controls serving size and recalculates ingredient quantities
    │   ├── useTheme.js                           # Handles switching between light and dark themes
    │   └── useTimer.js                           # Cooking timer logic
    ├── utils/
    │   ├── fetchJson.js                          # Fetch wrapper with response status validation and AbortSignal support
    │   ├── mealDbApi.js                          # TheMealDB API requests and data mapping utilities
    │   ├── pluralize.js                          # Ukrainian noun declension helper (% 10 / % 100 rules)
    │   └── validation.js                         # Input and localStorage data validation helpers
    ├── data/
    │   └── constants.js                          # localStorage keys, Recipe of the Day ID, and InjectionKey symbol
    └── components/                               # Reusable UI components (AppNavbar with mobile burger menu, cards, filters, form, details)
```

## How to Run Locally
1. Clone the repository and navigate to the project folder:
   ```bash
   git clone <your-repository-url>
   cd smachno
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the terminal in your browser (usually `http://localhost:5173`).

**Why can't you just double-click `index.html` to open it?**  
This application is built using **ES modules** (`<script type="module">`) and Single File Components (`.vue`), which require compilation via **Vite**. Opening the file directly over the `file://` protocol causes the browser to block ES module imports due to CORS security policies, and browsers cannot natively parse `.vue` files without a local server.

## Live Demo

Live version of the app hosted online:  
https://smachno-recipes.netlify.app/

---

## API Key Note
This project uses the free public test key **`1`** in the **TheMealDB API** base URL (`https://themealdb.com`).  
This key is an openly documented demo key provided by the API authors for educational and non-commercial projects. It is not tied to any paid account or personal credentials, making it completely safe to keep directly in client-side code inside a public repository.

