# Moodify

Moodify is a modern mood-based music recommendation web app built with React + Vite.  
Users select a mood and instantly get song recommendations powered by the iTunes Search API.

## Features

- Mood-based recommendations for 6 moods: Happy, Sad, Relax, Workout, Party, Focus
- Tamil-first recommendation engine with related-language expansion (Telugu, Hindi, Malayalam, English based on mood)
- Related-song blending across related moods and related languages
- Trending songs and popular artists on the landing page
- Song search by title or artist
- Reusable bottom music player with:
  - Play
  - Pause
  - Stop
  - Progress bar with seek support
- Favorites playlist with localStorage persistence
- Mood analytics chart (tracks most selected moods)
- AI-style mood suggestion from free-text input (keyword-based)
- Language preference support (English / Hindi), saved in localStorage
- Dark theme only UI with modern gradients, glassmorphism cards, and Framer Motion animations
- Fully responsive on mobile, tablet, and desktop

## Tech Stack

- React 19 + Vite
- JavaScript (ES6+)
- Tailwind CSS v4
- Axios
- React Router DOM
- Framer Motion
- iTunes Search API

## Project Structure

```text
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
		i18n.js
		moodMapping.js
	App.jsx
	index.css
	main.jsx
```

## API Integration

All API logic is centralized in `src/services/api.js`.

Implemented service functions:

- `fetchSongsByMood(moodId)`
- `fetchTrendingSongs()`
- `fetchPopularArtists()`
- `searchSongs(term)`

Track responses are normalized into a consistent structure for all UI components.

Base endpoint used:

https://itunes.apple.com/search

Example query shape:

- term: search keyword (mood query, song, artist)
- media: music
- entity: song
- limit: number of items
- country: market code (default IN in this project)

## Local Development

### 1. Clone and install

```bash
git clone <your-repo-url>
cd mood-based-music
npm install
```

### 2. Run development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## State Management

The app uses React hooks and app-level state for:

- Selected mood
- Recommendation songs
- Trending songs and artists
- Search results
- Favorites list
- Current playing song
- Mood analytics
- Language preference
- Loading and error states

Persisted localStorage keys:

- `moodify_favorites`
- `moodify_mood_analytics`
- `moodify_language`

## Mood Mapping

- happy -> pop
- sad -> acoustic
- relax -> chill
- workout -> edm
- party -> dance
- focus -> classical

Mood mapping and AI-style text suggestion logic are defined in `src/utils/moodMapping.js`.

Language strategy per mood:

- Preferred language: Tamil
- Related languages vary by mood (for diversity): Telugu, Hindi, Malayalam, English
- Related moods are also queried to expand recommendations naturally
- Final result set merges preferred + related language + related mood songs and removes duplicates

## Tamil Song Examples

Sample Tamil songs you can search directly in this app:

- Naa Ready
- Arabic Kuthu
- Rowdy Baby
- Vaathi Coming
- Enjoy Enjaami

## Deployment

### Deploy with GitHub

```bash
git init
git add .
git commit -m "Initial Moodify setup"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### Deploy to Netlify

1. Import repository from GitHub
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy

If routes refresh to 404, add a `_redirects` file in `public/`:

```text
/* /index.html 200
```

### Deploy to Vercel

1. Import repository from GitHub
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy

For SPA route handling on Vercel, optionally add `vercel.json`:

```json
{
	"rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## License

This project is for learning and portfolio use.
