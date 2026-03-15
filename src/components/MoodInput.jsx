/**
 * MoodInput Component
 * Multi-input mood selector with text, emojis, and intensity slider
 */

import { useState } from 'react';
import { MOOD_EMOJIS, sanitizeInput } from '../utils/moodHelpers';

export default function MoodInput({ onAnalyze, isLoading }) {
    const [moodText, setMoodText] = useState('');
    const [selectedEmoji, setSelectedEmoji] = useState(null);
    const [intensity, setIntensity] = useState(5);
    const [error, setError] = useState('');

    // Handle emoji selection
    const handleEmojiClick = (emojiData) => {
        if (selectedEmoji?.emoji === emojiData.emoji) {
            setSelectedEmoji(null);
        } else {
            setSelectedEmoji(emojiData);
            // Optionally append to text if empty
            if (!moodText) {
                setMoodText(`I'm feeling ${emojiData.mood}`);
            }
        }
        setError('');
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Get the mood text - either from input or from emoji
        let finalMoodText = moodText.trim();
        if (!finalMoodText && selectedEmoji) {
            finalMoodText = `I'm feeling ${selectedEmoji.mood}`;
        }

        // Validation
        if (!finalMoodText) {
            setError('Please describe your mood or select an emoji');
            return;
        }

        // Sanitize input
        const sanitizedMood = sanitizeInput(finalMoodText);

        // Call the analyze function
        setError('');
        onAnalyze(sanitizedMood, intensity);
    };

    return (
        <section className="py-12 px-4">
            <div className="max-w-2xl mx-auto">
                <div className="glass-card rounded-3xl p-6 sm:p-8 animate-fade-in-up">
                    {/* Section Header */}
                    <div className="text-center mb-8">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                            How are you feeling?
                        </h2>
                        <p className="text-gray-400">
                            Share your mood and let AI find the perfect music for you
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {/* Text Input */}
                        <div className="mb-6">
                            <label htmlFor="moodInput" className="block text-sm font-medium text-gray-300 mb-2">
                                Describe your mood
                            </label>
                            <textarea
                                id="moodInput"
                                value={moodText}
                                onChange={(e) => {
                                    setMoodText(e.target.value);
                                    setError('');
                                }}
                                placeholder="I'm feeling excited about my weekend plans..."
                                className="w-full h-24 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all"
                                disabled={isLoading}
                            />
                        </div>

                        {/* Emoji Selector */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-300 mb-3">
                                Or select a mood
                            </label>
                            <div className="flex flex-wrap gap-2 justify-center">
                                {MOOD_EMOJIS.map((emojiData) => (
                                    <button
                                        key={emojiData.emoji}
                                        type="button"
                                        onClick={() => handleEmojiClick(emojiData)}
                                        disabled={isLoading}
                                        className={`emoji-btn flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${selectedEmoji?.emoji === emojiData.emoji
                                                ? 'selected bg-purple-500/30 border-2 border-purple-400'
                                                : 'bg-white/5 border border-white/10 hover:bg-white/10'
                                            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    >
                                        <span className="text-2xl">{emojiData.emoji}</span>
                                        <span className="text-xs text-gray-400">{emojiData.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Intensity Slider */}
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-3">
                                <label className="text-sm font-medium text-gray-300">
                                    Mood Intensity
                                </label>
                                <span className="text-2xl font-bold bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 bg-clip-text text-transparent">
                                    {intensity}/10
                                </span>
                            </div>
                            <input
                                type="range"
                                min="1"
                                max="10"
                                value={intensity}
                                onChange={(e) => setIntensity(Number(e.target.value))}
                                className="intensity-slider w-full"
                                disabled={isLoading}
                            />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>Subtle</span>
                                <span>Moderate</span>
                                <span>Intense</span>
                            </div>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm text-center">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full btn-gradient py-4 px-6 rounded-xl font-semibold text-white text-lg flex items-center justify-center gap-3 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                        >
                            {isLoading ? (
                                <>
                                    <div className="spinner w-6 h-6" />
                                    <span>Analyzing your mood...</span>
                                </>
                            ) : (
                                <>
                                    <span>✨</span>
                                    <span>Analyze My Mood</span>
                                    <span>🎵</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
