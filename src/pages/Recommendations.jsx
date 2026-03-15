import { motion } from 'framer-motion';
import SearchBar from '../components/SearchBar';
import SongCard from '../components/SongCard';

export default function Recommendations({
  selectedMood,
  songs,
  onSearch,
  isSearching,
  isLoading,
  onPlaySong,
  onToggleFavorite,
  isFavorite,
  error,
  t,
  getMoodLabel,
  selectedMusicLanguage,
  relatedMusicLanguages,
}) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <section className="mb-8 rounded-3xl border border-white/10 bg-black/45 p-6 backdrop-blur-xl">
        <h1 className="text-3xl font-black text-white">{t.recommendationsTitle}</h1>
        <p className="mt-2 text-slate-300">
          {selectedMood
            ? t.showingMoodTracks(getMoodLabel(selectedMood.id))
            : t.chooseMoodOrSearch}
        </p>
        <p className="mt-1 text-sm text-cyan-200/80">{t.recommendationsLanguageNote}</p>
        {selectedMusicLanguage && (
          <p className="mt-2 text-xs text-cyan-100/90">
            {t.selectedMusicLanguage}: {selectedMusicLanguage} | {t.relatedLanguagesLabel}:{' '}
            {relatedMusicLanguages.join(', ')}
          </p>
        )}
      </section>

      <SearchBar onSearch={onSearch} isSearching={isSearching} t={t} />

      {error && <p className="mb-4 rounded-lg bg-red-500/15 p-3 text-red-200">{error}</p>}

      {isLoading ? (
        <p className="text-slate-300">{t.loadingRecommendations}</p>
      ) : songs.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {songs.map((song, index) => (
            <SongCard
              key={`${song.id}-${index}`}
              song={song}
              index={index}
              onPlay={onPlaySong}
              onToggleFavorite={onToggleFavorite}
              isFavorite={isFavorite(song.id)}
              t={t}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-black/30 p-6 text-slate-300">
          {t.noSongsFound}
        </div>
      )}
    </motion.main>
  );
}