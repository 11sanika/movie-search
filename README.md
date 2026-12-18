# 🎬 Movie Search App

A responsive movie search app built with React.js. Search any movie, see posters, and open a details view with rating, plot, director and cast.

**Live Demo:** _add your GitHub Pages link here_

## Features

- Search movies by title using the OMDb API
- Movie details popup (rating, runtime, genre, plot, cast)
- Loading spinner, "movie not found" and network error handling
- "Load more" pagination
- Recent searches saved in localStorage
- Light / dark mode (saved in localStorage)
- Fully responsive layout

## Tech Stack

React.js (hooks), JavaScript (ES6+), Vite, CSS3, OMDb REST API

## Run locally

1. Get a free API key at https://www.omdbapi.com/apikey.aspx (check your email and click the activation link).
2. Install dependencies:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env` and paste your key:
   ```
   VITE_OMDB_API_KEY=your_key_here
   ```
4. Start the dev server:
   ```
   npm run dev
   ```

## Deploy to GitHub Pages

1. Create a GitHub repo and push this project.
2. Make sure `.env` exists locally (the key is baked in at build time).
3. Run:
   ```
   npm run deploy
   ```
4. On GitHub: Settings → Pages → set the source to the `gh-pages` branch.

## Project structure

```
src/
├── api/omdb.js              # all API calls
├── hooks/useLocalStorage.js # useState + localStorage
├── components/
│   ├── SearchBar.jsx
│   ├── MovieList.jsx
│   ├── MovieCard.jsx
│   ├── MovieModal.jsx
│   └── Spinner.jsx
├── App.jsx                  # main state and logic
├── App.css
└── main.jsx
```
