# Moodify - Mood Based Music Recommendation App

Moodify is a modern React web app that recommends songs based on user mood and supports favorites, search, and a reusable audio preview player.

## Tech Stack

- React + Vite
- JavaScript (ES6+)
- Tailwind CSS
- Axios
- React Router
- Framer Motion
- Deezer Search API (via CORS proxy)

## Step 1: Project Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Create production build:

```bash
npm run build
```

## Step 2: Folder Structure

```txt
src/
	components/
		MoodAnalytics.jsx
		MoodSelector.jsx
		MusicPlayer.jsx
		Navbar.jsx
		SearchBar.jsx
		SongCard.jsx
	pages/
		Favorites.jsx
		Home.jsx
		Recommendations.jsx
	services/
		api.js
	utils/
		moodMapping.js
	App.jsx
	main.jsx
	index.css
```

## Step 3: Core Features Implemented

- Landing page with hero, app description, mood selection, and trending songs
- Mood options: Happy, Sad, Relax, Workout, Party, Focus
- Mood-to-genre/query mapping in a dedicated utility
- Recommendations page with search by song title or artist
- Song cards with cover, title, artist, play preview, and favorite action
- Reusable bottom music player with play, pause, stop, and progress seeking
- Favorites page with localStorage persistence
- Trending songs and popular artists section
- Mood analytics chart (most selected mood)
- Dark/light toggle
- AI-style mood suggestion from user text input (keyword based)

## Step 4: API Integration

API requests are handled in `src/services/api.js` using Axios.

Implemented requests:

- `fetchSongsByMood(moodId)`
- `fetchTrendingSongs()`
- `searchSongs(term)`
- `fetchPopularArtists()`

All tracks are normalized into a single song shape for reusable components.

## Step 5: State Management

React hooks used:

- `useState`
- `useEffect`
- `useMemo`

App-level state manages:

- selected mood
- recommendations
- search results
- favorites
- current playing song
- loading and error UI

## Step 6: UI and Animation

- Dark music app visual language
- Glassmorphism cards and gradient background aura
- Framer Motion page and card transitions
- Fully responsive layout for mobile, tablet, and desktop

## Step 7: Deployment Guide

### Deploy with GitHub

1. Initialize git and push:

```bash
git init
git add .
git commit -m "Build Moodify app"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### Deploy to Netlify

1. Connect repository in Netlify.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy.

### Deploy to Vercel

1. Import GitHub repo in Vercel.
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy.
