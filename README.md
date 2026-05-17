# VUE Blog App
A simple Blog Application built with Vue 3 and Vue Router for my AltSchool assessment.

### Features
1. Home page displaying a list of blog posts fetched from a live API
2. Each post shows a title and a brief excerpt with a "Read More" link
3. Detail page showing the full content of a selected blog post
4. Navigation to return to the Home page or go back to the previous page
5. 404 fallback page for non-existent routes
6. Error Boundary for catching and displaying runtime errors
7. Suspense with lazy-loaded route components

### Tech Stack
1. Vue 3 (Composition API with <script setup>)
2. Vue Router 4
3. Vue CLI (Webpack)
4. JavaScript (ES6+)

## API
Posts are fetched from the following API:
All posts: https://api.oluwasetemi.dev/posts
Single post: https://api.oluwasetemi.dev/posts/:id

## Project setup
nvm install 18
nvm use 18

### Install dependencies
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

## Project Structure
src/
├── components/
│   ├── BlogCard.vue       # Reusable post card component
│   └── ErrorBoundary.vue  # Error boundary wrapper
├── views/
│   ├── Home.vue           # Home page - lists all blog posts
│   ├── PostDetail.vue     # Detail page - shows full post content
│   └── NotFound.vue       # 404 fallback page
├── router/
│   └── index.js           # Vue Router configuration
├── App.vue                # Root component with Suspense and ErrorBoundary
├── main.js                # App entry point
└── style.css              # General styling

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
