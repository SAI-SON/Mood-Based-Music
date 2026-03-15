import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import MusicPlayer from './components/MusicPlayer';
import Home from './pages/Home';
import Recommendations from './pages/Recommendations';
import Favorites from './pages/Favorites';
import {
  fetchPopularArtists,
  fetchSongsByMoodAndLanguage,
  fetchTrendingSongs,
  searchSongs,
} from './services/api';
import { MOOD_OPTIONS, MUSIC_LANGUAGES, suggestMoodFromText } from './utils/moodMapping';
import { getMoodLabel, getTranslation, SUPPORTED_LANGUAGES } from './utils/i18n';

const FAVORITES_STORAGE_KEY = 'moodify_favorites';
const ANALYTICS_STORAGE_KEY = 'moodify_mood_analytics';
const LANGUAGE_STORAGE_KEY = 'moodify_language';
const MUSIC_LANGUAGE_STORAGE_KEY = 'moodify_music_language';

function AppShell() {
  const location = useLocation();
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((item) => item.value === saved)) {
      return saved;
    }
    return 'en';
  });
  const [selectedMood, setSelectedMood] = useState(null);
  const [musicLanguage, setMusicLanguage] = useState(() => {
    const saved = localStorage.getItem(MUSIC_LANGUAGE_STORAGE_KEY);
    return saved && MUSIC_LANGUAGES.includes(saved) ? saved : 'tamil';
  });
  const [recommendations, setRecommendations] = useState([]);
  const [trendingSongs, setTrendingSongs] = useState([]);
  const [popularArtists, setPopularArtists] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [moodStats, setMoodStats] = useState(() => {
    return JSON.parse(localStorage.getItem(ANALYTICS_STORAGE_KEY) || '{}');
  });
  const [currentSong, setCurrentSong] = useState(null);
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false);
  const [isLoadingTrending, setIsLoadingTrending] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem(MUSIC_LANGUAGE_STORAGE_KEY, musicLanguage);
  }, [musicLanguage]);

  useEffect(() => {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    const loadHomeData = async () => {
      setIsLoadingTrending(true);
      setError('');
      try {
        const [tracks, artists] = await Promise.all([
          fetchTrendingSongs(),
          fetchPopularArtists(),
        ]);
        setTrendingSongs(tracks);
        setPopularArtists(artists);
      } catch (err) {
        setError(err.message || 'Could not load trending music right now.');
      } finally {
        setIsLoadingTrending(false);
      }
    };

    loadHomeData();
  }, []);

  const incrementMoodAnalytics = (moodId) => {
    setMoodStats((prev) => {
      const next = { ...prev, [moodId]: (prev[moodId] || 0) + 1 };
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleMoodSelect = async (moodId) => {
    const mood = MOOD_OPTIONS.find((item) => item.id === moodId);
    if (!mood) return;

    setSelectedMood(mood);
    setIsLoadingRecommendations(true);
    setSearchResults([]);
    setError('');

    try {
      const songs = await fetchSongsByMoodAndLanguage(moodId, musicLanguage);
      setRecommendations(songs);
      incrementMoodAnalytics(moodId);
    } catch (err) {
      setRecommendations([]);
      setError(err.message || 'Could not fetch recommendations.');
    } finally {
      setIsLoadingRecommendations(false);
    }
  };

  useEffect(() => {
    if (!selectedMood) return;

    const refreshRecommendations = async () => {
      setIsLoadingRecommendations(true);
      setSearchResults([]);
      setError('');
      try {
        const songs = await fetchSongsByMoodAndLanguage(selectedMood.id, musicLanguage);
        setRecommendations(songs);
      } catch (err) {
        setRecommendations([]);
        setError(err.message || 'Could not fetch recommendations.');
      } finally {
        setIsLoadingRecommendations(false);
      }
    };

    refreshRecommendations();
  }, [musicLanguage, selectedMood]);

  const handleSearch = async (term) => {
    if (!term.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    setError('');
    try {
      const songs = await searchSongs(term);
      setSearchResults(songs);
    } catch (err) {
      setSearchResults([]);
      setError(err.message || 'Search failed.');
    } finally {
      setIsSearching(false);
    }
  };

  const toggleFavorite = (song) => {
    setFavorites((prev) => {
      const exists = prev.some((fav) => fav.id === song.id);
      if (exists) {
        return prev.filter((fav) => fav.id !== song.id);
      }
      return [song, ...prev];
    });
  };

  const isFavorite = (songId) => favorites.some((song) => song.id === songId);
  const relatedMusicLanguages = MUSIC_LANGUAGES.filter((item) => item !== musicLanguage);
  const t = getTranslation(language);

  return (
    <div className="min-h-screen bg-app text-app pb-40">
      <div className="aurora-bg" aria-hidden="true" />
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        languageOptions={SUPPORTED_LANGUAGES}
      />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <Home
                selectedMood={selectedMood}
                onSelectMood={handleMoodSelect}
                onSuggestMood={suggestMoodFromText}
                trendingSongs={trendingSongs}
                popularArtists={popularArtists}
                moodStats={moodStats}
                onPlaySong={setCurrentSong}
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
                isLoading={isLoadingTrending}
                error={error}
                t={t}
                getMoodLabel={(moodId) => getMoodLabel(moodId, language)}
                musicLanguage={musicLanguage}
                onMusicLanguageChange={setMusicLanguage}
                musicLanguageOptions={MUSIC_LANGUAGES}
              />
            }
          />
          <Route
            path="/recommendations"
            element={
              <Recommendations
                selectedMood={selectedMood}
                songs={searchResults.length ? searchResults : recommendations}
                onSearch={handleSearch}
                isSearching={isSearching}
                isLoading={isLoadingRecommendations}
                onPlaySong={setCurrentSong}
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
                error={error}
                t={t}
                getMoodLabel={(moodId) => getMoodLabel(moodId, language)}
                selectedMusicLanguage={musicLanguage}
                relatedMusicLanguages={relatedMusicLanguages}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onPlaySong={setCurrentSong}
                onToggleFavorite={toggleFavorite}
                t={t}
              />
            }
          />
        </Routes>
      </AnimatePresence>

      <MusicPlayer currentSong={currentSong} t={t} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
