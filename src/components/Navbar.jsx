import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';

export default function Navbar({ language, onLanguageChange, t, languageOptions }) {
    const navItems = [
        { label: t.navHome, to: '/' },
        { label: t.navRecommendations, to: '/recommendations' },
        { label: t.navFavorites, to: '/favorites' },
    ];

    return (
        <header className="sticky top-0 z-40 border-b border-white/10 backdrop-blur-xl bg-black/35">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <NavLink to="/" className="flex items-center gap-3">
                    <span className="text-3xl">🎧</span>
                    <div>
                        <p className="text-lg font-black tracking-wide text-white">Moodify</p>
                        <p className="text-xs text-slate-300">{t.appTagline}</p>
                    </div>
                </NavLink>

                <div className="hidden items-center gap-2 md:flex">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `rounded-full px-4 py-2 text-sm transition ${
                                    isActive ? 'bg-white text-slate-900' : 'text-slate-200 hover:bg-white/15'
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>

                <motion.div whileHover={{ scale: 1.02 }} className="flex items-center gap-2">
                    <label htmlFor="language-select" className="text-xs text-slate-300">
                        {t.language}
                    </label>
                    <select
                        id="language-select"
                        value={language}
                        onChange={(event) => onLanguageChange(event.target.value)}
                        className="rounded-full border border-white/20 bg-black/40 px-3 py-2 text-sm text-white outline-none hover:bg-white/10"
                    >
                        {languageOptions.map((option) => (
                            <option key={option.value} value={option.value} className="bg-slate-900 text-white">
                                {option.label}
                            </option>
                        ))}
                    </select>
                </motion.div>
            </nav>
        </header>
    );
}
