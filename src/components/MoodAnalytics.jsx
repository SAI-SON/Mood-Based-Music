import { MOOD_OPTIONS } from '../utils/moodMapping';

export default function MoodAnalytics({ moodStats, t, getMoodLabel }) {
  const entries = MOOD_OPTIONS.map((mood) => ({
    ...mood,
    count: moodStats[mood.id] || 0,
  }));

  const maxCount = Math.max(...entries.map((entry) => entry.count), 1);

  return (
    <section className="rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-xl">
      <h3 className="mb-4 text-xl font-bold text-white">{t.moodAnalytics}</h3>
      <div className="space-y-3">
        {entries.map((entry) => (
          <div key={entry.id}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="text-slate-200">
                {entry.emoji} {getMoodLabel(entry.id)}
              </span>
              <span className="text-cyan-300">{entry.count}</span>
            </div>
            <div className="h-2 rounded-full bg-white/10">
              <div
                className={`h-2 rounded-full bg-gradient-to-r ${entry.color}`}
                style={{ width: `${(entry.count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}