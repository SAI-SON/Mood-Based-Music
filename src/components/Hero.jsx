/**
 * Hero Component
 * Landing section with animated gradient background and app introduction
 */

export default function Hero() {
    return (
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Animated background shapes */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                {/* Animated Icon */}
                <div className="text-7xl sm:text-8xl mb-6 animate-float">
                    🎵
                </div>

                {/* Main Title */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4">
                    <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                        MoodSync AI
                    </span>
                </h1>

                {/* Tagline */}
                <p className="text-2xl sm:text-3xl font-semibold text-white/90 mb-4">
                    Feel it. Play it.
                </p>

                {/* Subtext */}
                <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                    AI-powered music tailored to your emotions. Share how you feel, and let our
                    intelligent system curate the perfect playlist for your mood.
                </p>

                {/* Feature badges */}
                <div className="flex flex-wrap justify-center gap-3 mb-8">
                    {['AI Mood Analysis', 'Smart Playlists', 'Emotional Insights'].map((feature, index) => (
                        <span
                            key={feature}
                            className="glass px-4 py-2 rounded-full text-sm text-white/80 animate-fade-in-up"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            ✨ {feature}
                        </span>
                    ))}
                </div>

                {/* Scroll indicator */}
                <div className="animate-bounce mt-8">
                    <svg
                        className="w-6 h-6 mx-auto text-white/50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 14l-7 7m0 0l-7-7m7 7V3"
                        />
                    </svg>
                    <p className="text-sm text-white/50 mt-2">Scroll to begin</p>
                </div>
            </div>
        </section>
    );
}
