import { motion } from 'framer-motion';

export default function SongCard({ song, onPlay, onToggleFavorite, isFavorite, index = 0, t }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      whileHover={{ y: -6 }}
      className="group rounded-2xl border border-white/10 bg-slate-900/70 p-4 shadow-xl backdrop-blur"
    >
      <img
        src={song.cover || 'https://placehold.co/320x320/111827/F8FAFC?text=Moodify'}
        alt={`${song.title} album cover`}
        className="aspect-square w-full rounded-xl object-cover"
      />

      <div className="mt-3">
        <h3 className="line-clamp-1 text-base font-bold text-white">{song.title}</h3>
        <p className="line-clamp-1 text-sm text-slate-300">{song.artist}</p>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPlay(song)}
          disabled={!song.preview}
          className="flex-1 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold text-black transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-emerald-500/40"
        >
          {song.preview ? t.playPreview : t.noPreview}
        </button>
        <button
          type="button"
          onClick={() => onToggleFavorite(song)}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
            isFavorite
              ? 'bg-rose-500 text-white hover:bg-rose-400'
              : 'bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          {isFavorite ? t.saved : t.favorite}
        </button>
      </div>
    </motion.article>
  );
}