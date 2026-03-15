import { motion } from 'framer-motion';

function toLabel(language) {
  return language.charAt(0).toUpperCase() + language.slice(1);
}

export default function LanguageSelector({
  selectedLanguage,
  onSelectLanguage,
  languageOptions,
  t,
}) {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">
      <h2 className="mb-4 text-2xl font-bold text-white">{t.musicLanguageTitle}</h2>
      <p className="mb-4 text-sm text-slate-300">{t.musicLanguageDesc}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {languageOptions.map((language, index) => {
          const active = selectedLanguage === language;
          return (
            <motion.button
              key={language}
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -2 }}
              onClick={() => onSelectLanguage(language)}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                active
                  ? 'border-cyan-300/70 bg-cyan-300/20 text-cyan-100'
                  : 'border-white/15 bg-black/35 text-white hover:border-cyan-300/50 hover:bg-cyan-400/10'
              }`}
            >
              {toLabel(language)}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
