/**
 * MoodHistory Component
 * Displays past mood analyses with timeline view and statistics
 */

import { useState } from 'react';
import {
    getMoodHistory,
    clearMoodHistory,
    getMoodStatistics,
    formatRelativeTime,
    getValenceColorClass
} from '../utils/moodHelpers';

export default function MoodHistory({ onRefresh }) {
    const [history, setHistory] = useState(() => getMoodHistory());
    const [showConfirm, setShowConfirm] = useState(false);
    const stats = getMoodStatistics();

    // Handle clear history
    const handleClear = () => {
        clearMoodHistory();
        setHistory([]);
        setShowConfirm(false);
        if (onRefresh) onRefresh();
    };

    // Refresh history data
    const refreshHistory = () => {
        setHistory(getMoodHistory());
    };

    if (history.length === 0) {
        return (
            <section className="py-12 px-4">
                <div className="max-w-2xl mx-auto">
                    <div className="glass-card rounded-3xl p-8 text-center animate-fade-in-up">
                        <div className="text-6xl mb-4">📊</div>
                        <h3 className="text-xl font-bold text-white mb-2">No Mood History Yet</h3>
                        <p className="text-gray-400">
                            Your mood analyses will appear here. Start by analyzing your current mood!
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Statistics Card */}
                <div className="glass-card rounded-3xl p-6 mb-8 animate-fade-in-up">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                        <span>📈</span> Your Mood Statistics
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {/* Total Entries */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-3xl font-bold text-purple-400">{stats.totalEntries}</p>
                            <p className="text-xs text-gray-400 mt-1">Total Analyses</p>
                        </div>

                        {/* Most Common Mood */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-xl font-bold text-pink-400 truncate">
                                {stats.mostCommonMood || '-'}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">Most Common Mood</p>
                        </div>

                        {/* Average Intensity */}
                        <div className="p-4 bg-white/5 rounded-xl text-center">
                            <p className="text-3xl font-bold text-indigo-400">{stats.averageIntensity}</p>
                            <p className="text-xs text-gray-400 mt-1">Avg Intensity</p>
                        </div>

                        {/* Valence Breakdown */}
                        <div className="p-4 bg-white/5 rounded-xl">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-green-400">Positive</span>
                                <span className="text-green-400">{stats.valenceBreakdown.Positive}</span>
                            </div>
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-gray-400">Neutral</span>
                                <span className="text-gray-400">{stats.valenceBreakdown.Neutral}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-red-400">Negative</span>
                                <span className="text-red-400">{stats.valenceBreakdown.Negative}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* History Timeline */}
                <div className="glass-card rounded-3xl p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <span>📜</span> Mood History
                        </h3>

                        {/* Clear Button */}
                        {!showConfirm ? (
                            <button
                                onClick={() => setShowConfirm(true)}
                                className="px-4 py-2 text-sm text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                            >
                                Clear History
                            </button>
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-400">Are you sure?</span>
                                <button
                                    onClick={handleClear}
                                    className="px-3 py-1 text-sm bg-red-500/30 text-red-300 rounded-lg hover:bg-red-500/40 transition-colors"
                                >
                                    Yes
                                </button>
                                <button
                                    onClick={() => setShowConfirm(false)}
                                    className="px-3 py-1 text-sm bg-white/10 text-gray-300 rounded-lg hover:bg-white/20 transition-colors"
                                >
                                    No
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Timeline */}
                    <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                        {history.slice(0, 20).map((entry, index) => (
                            <div
                                key={entry.id}
                                className="timeline-item animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <div className="flex items-start gap-3 p-4 bg-white/5 rounded-xl hover:bg-white/8 transition-colors">
                                    {/* Mood Badge */}
                                    <div className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${getValenceColorClass(entry.valence)}`}>
                                        {entry.moodType}
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-gray-300 text-sm line-clamp-2">
                                            {entry.userInput}
                                        </p>
                                        <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                                            <span>Intensity: {entry.intensity}/10</span>
                                            <span>•</span>
                                            <span>{entry.energyLevel} Energy</span>
                                            <span>•</span>
                                            <span>{formatRelativeTime(entry.timestamp)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {history.length > 20 && (
                        <p className="text-center text-sm text-gray-500 mt-4">
                            Showing 20 of {history.length} entries
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
