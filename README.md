# React Movies

A movie search app built with React 19, TypeScript and Vite. It searches the
[TMDB](https://www.themoviedb.org/) API, shows the results in a grid and opens
movie details in a modal window.

## Features

- Search movies by title (the search form uses React 19 Form Actions)
- Loading and error states
- Toast notifications for an empty query and for an empty result
- Movie details modal (closes on the close button, the Escape key and a
  backdrop click)

## Tech stack

- React 19, TypeScript, Vite
- axios
- CSS Modules, modern-normalize
- React Hot Toast
- Prettier, Oxlint

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root (see `.env.example`) and add your
   TMDB API read access token:

   ```
   VITE_TMDB_TOKEN=your_tmdb_read_access_token
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - type-check and build for production
- `npm run lint` - run the linter
- `npm run format` - format the project with Prettier
- `npm run format:check` - check formatting with Prettier
