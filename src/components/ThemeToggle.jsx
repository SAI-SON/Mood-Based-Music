/**
 * ThemeToggle Component
 * Animated toggle switch for dark/light theme
 */

export default function ThemeToggle({ isDarkMode, onToggle }) {
    return (
        <button
            onClick={onToggle}
            className={`relative w-16 h-8 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-transparent ${isDarkMode
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600'
                    : 'bg-gradient-to-r from-yellow-400 to-orange-400'
                }`}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
        >
            {/* Toggle circle */}
            <span
                className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-lg transform transition-all duration-300 flex items-center justify-center text-sm ${isDarkMode ? 'left-1' : 'left-9'
                    }`}
            >
                {isDarkMode ? '🌙' : '☀️'}
            </span>

            {/* Background icons */}
            <span className={`absolute left-2 top-1.5 text-sm transition-opacity duration-300 ${isDarkMode ? 'opacity-0' : 'opacity-100'}`}>
                🌙
            </span>
            <span className={`absolute right-2 top-1.5 text-sm transition-opacity duration-300 ${isDarkMode ? 'opacity-100' : 'opacity-0'}`}>
                ☀️
            </span>
        </button>
    );
}
