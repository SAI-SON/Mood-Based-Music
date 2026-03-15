import { motion } from 'framer-motion';
import { MOOD_OPTIONS } from '../utils/moodMapping';

export default function MoodSelector({ selectedMood, onSelectMood, t, getMoodLabel }) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
      <h2 className="mb-4 text-2xl font-bold text-white">{t.selectMood}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {MOOD_OPTIONS.map((mood, index) => {
          const active = selectedMood?.id === mood.id;
          return (
            <motion.button
              key={mood.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              onClick={() => onSelectMood(mood.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? 'border-white/60 bg-white/20'
                  : 'border-white/10 bg-black/35 hover:border-white/40'
              }`}
            >
              <div className="mb-2 text-2xl">{mood.emoji}</div>
              <p className="text-sm font-semibold text-white">{getMoodLabel(mood.id)}</p>
              <div className={`mt-2 h-1.5 rounded-full bg-gradient-to-r ${mood.color}`} />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}