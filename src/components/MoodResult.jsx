/**
 * MoodResult Component
 * Displays AI mood analysis results with beautiful cards and visualizations
 */

import { getValenceColorClass } from '../utils/moodHelpers';

export default function MoodResult({ result, onShare }) {
    if (!result) return null;

    // Parse color palette into individual colors (attempt to extract hex or color names)
    const parseColorPalette = (colorString) => {
        // Common color mappings for display
        const colorMap = {
            'purple': '#9b59b6',
            'deep purple': '#6a1b9a',
            'blue': '#3498db',
            'soft blue': '#74b9ff',
            'twilight': '#4a69bd',
            'gray': '#95a5a6',
            'grey': '#95a5a6',
            'green': '#2ecc71',
            'red': '#e74c3c',
            'orange': '#f39c12',
            'yellow': '#f1c40f',
            'pink': '#e91e63',
            'gold': '#ffd700',
            'silver': '#c0c0c0',
            'black': '#2c3e50',
            'white': '#ecf0f1',
            'turquoise': '#1abc9c',
            'violet': '#8e44ad',
            'indigo': '#3f51b5',
            'cyan': '#00bcd4',
            'teal': '#009688',
            'lavender': '#e1bee7',
            'coral': '#ff7675',
            'navy': '#2c3e50',
            'midnight': '#1a1a2e',
        };

        const colors = [];
        const lowerStr = colorString.toLowerCase();

        Object.entries(colorMap).forEach(([name, hex]) => {
            if (lowerStr.includes(name)) {
                colors.push({ name, hex });
            }
        });

        return colors.length > 0 ? colors.slice(0, 5) : [
            { name: 'primary', hex: '#667eea' },
            { name: 'secondary', hex: '#764ba2' },
        ];
    };

    const colors = parseColorPalette(result.colorPalette || '');

    return (
        <section className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Main Results Card */}
                <div className="glass-card rounded-3xl p-6 sm:p-8 animate-scale-in">
                    {/* Header with Mood Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                                Mood Analysis Complete
                            </h2>
                            <p className="text-gray-400">
                                Here's what AI discovered about your emotional state
                            </p>
                        </div>

                        {/* Mood Type Badge */}
                        <div className={`px-5 py-2 rounded-full font-semibold text-lg ${getValenceColorClass(result.valence)}`}>
                            {result.moodType}
                        </div>
                    </div>

                    {/* Emotional Insight */}
                    <div className="mb-8 p-5 bg-white/5 rounded-2xl border border-white/10">
                        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                            <span>💭</span> Emotional Insight
                        </h3>
                        <p className="text-gray-300 leading-relaxed">
                            {result.emotionalInsight}
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                        {/* Energy Level */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-xs text-gray-400 mb-1">Energy</p>
                            <p className={`text-xl font-bold ${result.energyLevel === 'High' ? 'text-orange-400' :
                                    result.energyLevel === 'Low' ? 'text-blue-400' : 'text-purple-400'
                                }`}>
                                {result.energyLevel}
                            </p>
                        </div>

                        {/* Valence */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-xs text-gray-400 mb-1">Valence</p>
                            <p className={`text-xl font-bold ${result.valence === 'Positive' ? 'text-green-400' :
                                    result.valence === 'Negative' ? 'text-red-400' : 'text-gray-300'
                                }`}>
                                {result.valence}
                            </p>
                        </div>

                        {/* Tempo */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-xs text-gray-400 mb-1">Tempo</p>
                            <p className="text-xl font-bold text-pink-400">
                                {result.tempoRange}
                            </p>
                        </div>

                        {/* Playlist Theme */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-xs text-gray-400 mb-1">Theme</p>
                            <p className="text-sm font-bold text-indigo-400 line-clamp-2">
                                {result.playlistTheme}
                            </p>
                        </div>
                    </div>

                    {/* Color Palette */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                            <span>🎨</span> Your Mood Colors
                        </h3>
                        <div className="flex flex-wrap items-center gap-3">
                            {colors.map((color, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div
                                        className="color-swatch"
                                        style={{ backgroundColor: color.hex }}
                                        title={color.name}
                                    />
                                    <span className="text-sm text-gray-400 capitalize">{color.name}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-gray-500 mt-2 italic">
                            {result.colorPalette}
                        </p>
                    </div>

                    {/* Recommended Genres */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                            <span>🎵</span> Recommended Genres
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {result.recommendedGenres?.map((genre, index) => (
                                <span
                                    key={index}
                                    className="genre-chip px-4 py-2 rounded-full text-sm text-white cursor-pointer"
                                >
                                    {genre}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Instruments */}
                    {result.recommendedInstruments?.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                <span>🎸</span> Instruments That Resonate
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {result.recommendedInstruments.map((instrument, index) => (
                                    <span
                                        key={index}
                                        className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-full text-sm text-purple-300"
                                    >
                                        {instrument}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Suggested Activities */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                            <span>✨</span> Suggested Activities
                        </h3>
                        <div className="grid sm:grid-cols-2 gap-3">
                            {result.suggestedActivities?.map((activity, index) => (
                                <div
                                    key={index}
                                    className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5"
                                >
                                    <span className="text-xl">
                                        {['🎧', '🚶', '📖', '🧘', '🎨', '☕'][index % 6]}
                                    </span>
                                    <span className="text-gray-300">{activity}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Music Description */}
                    <div className="mb-6 p-5 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl border border-purple-400/20">
                        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                            <span>🎼</span> Perfect Music For You
                        </h3>
                        <p className="text-gray-300 italic leading-relaxed">
                            "{result.musicDescription}"
                        </p>
                    </div>

                    {/* Share Button */}
                    <div className="flex justify-center">
                        <button
                            onClick={onShare}
                            className="btn-gradient px-8 py-3 rounded-xl font-semibold text-white flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                            Share My Mood
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
