import { motion } from 'framer-motion';
import SongCard from '../components/SongCard';

export default function Favorites({ favorites, onPlaySong, onToggleFavorite, t }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <section className="mb-8 rounded-3xl border border-white/10 bg-black/45 p-6 backdrop-blur-xl">
        <h1 className="text-3xl font-black text-white">{t.favoritesTitle}</h1>
        <p className="mt-2 text-slate-300">{t.favoritesDesc}</p>
      </section>

      {favorites.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {favorites.map((song, index) => (
            <SongCard
              key={`${song.id}-${index}`}
              song={song}
              index={index}
              onPlay={onPlaySong}
              onToggleFavorite={onToggleFavorite}
              isFavorite
              t={t}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-black/30 p-6 text-slate-300">
          {t.noFavorites}
        </div>
      )}
    </motion.main>
  );
}