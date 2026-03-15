import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import MoodSelector from '../components/MoodSelector';
import LanguageSelector from '../components/LanguageSelector';
import SongCard from '../components/SongCard';
import MoodAnalytics from '../components/MoodAnalytics';
import { getMoodById } from '../utils/moodMapping';

export default function Home({
  selectedMood,
  onSelectMood,
  onSuggestMood,
  trendingSongs,
  popularArtists,
  moodStats,
  onPlaySong,
  onToggleFavorite,
  isFavorite,
  isLoading,
  error,
  t,
  getMoodLabel,
  musicLanguage,
  onMusicLanguageChange,
  musicLanguageOptions,
}) {
  const navigate = useNavigate();
  const [moodText, setMoodText] = useState('');
  const [suggestion, setSuggestion] = useState(null);

  const handleMoodClick = async (moodId) => {
    await onSelectMood(moodId);
    navigate('/recommendations');
  };

  const handleSuggest = () => {
    const moodId = onSuggestMood(moodText);
    setSuggestion(getMoodById(moodId));
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8"
    >
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/45 p-8 shadow-2xl">
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <p className="mb-2 text-sm uppercase tracking-[0.24em] text-cyan-300">Moodify</p>
        <h1 className="max-w-2xl text-4xl font-black text-white sm:text-5xl">
          {t.heroTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          {t.heroDesc}
        </p>
        {selectedMood && (
          <div className="mt-5 flex flex-wrap gap-3">
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white">
              {t.currentMood}: {selectedMood.emoji} {getMoodLabel(selectedMood.id)}
            </p>
            <p className="inline-flex rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
              {t.selectedMusicLanguage}: {musicLanguage}
            </p>
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <LanguageSelector
            selectedLanguage={musicLanguage}
            onSelectLanguage={onMusicLanguageChange}
            languageOptions={musicLanguageOptions}
            t={t}
          />
          <MoodSelector selectedMood={selectedMood} onSelectMood={handleMoodClick} t={t} getMoodLabel={getMoodLabel} />
        </div>

        <section className="rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-xl">
          <h2 className="mb-2 text-2xl font-bold text-white">{t.aiSuggestionTitle}</h2>
          <p className="mb-4 text-sm text-slate-300">{t.aiSuggestionDesc}</p>
          <textarea
            rows={5}
            value={moodText}
            onChange={(event) => setMoodText(event.target.value)}
            placeholder={t.aiSuggestionPlaceholder}
            className="w-full rounded-xl border border-white/15 bg-black/50 p-3 text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleSuggest}
            className="mt-4 rounded-xl bg-cyan-400 px-5 py-2 font-semibold text-slate-900 hover:bg-cyan-300"
          >
            {t.suggestMood}
          </button>

          {suggestion && (
            <div className="mt-4 rounded-xl border border-white/15 bg-white/10 p-4 text-white">
              {t.suggestedMood}: {suggestion.emoji} {getMoodLabel(suggestion.id)}
            </div>
          )}
        </section>
      </div>

      <MoodAnalytics moodStats={moodStats} t={t} getMoodLabel={getMoodLabel} />

      <section className="rounded-3xl border border-white/10 bg-black/30 p-6 backdrop-blur-xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-white">{t.trendingSongs}</h2>
          <div className="flex flex-wrap gap-2">
            {popularArtists.map((artist) => (
              <span key={artist} className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-200">
                {artist}
              </span>
            ))}
          </div>
        </div>

        {error && <p className="mb-4 rounded-lg bg-red-500/15 p-3 text-sm text-red-200">{error}</p>}
        {isLoading ? (
          <p className="text-slate-300">{t.loadingTrending}</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trendingSongs.map((song, index) => (
              <SongCard
                key={song.id}
                song={song}
                index={index}
                onPlay={onPlaySong}
                onToggleFavorite={onToggleFavorite}
                isFavorite={isFavorite(song.id)}
                t={t}
              />
            ))}
          </div>
        )}
      </section>
    </motion.main>
  );
}