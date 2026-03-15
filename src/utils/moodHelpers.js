/**
 * Mood Helper Utilities
 * Contains helper functions for mood processing, storage, and mock data generation
 */

// Emoji mood mappings
export const MOOD_EMOJIS = [
    { emoji: '😊', label: 'Happy', mood: 'happy and joyful' },
    { emoji: '😢', label: 'Sad', mood: 'sad and melancholic' },
    { emoji: '😠', label: 'Angry', mood: 'angry and frustrated' },
    { emoji: '😌', label: 'Calm', mood: 'calm and peaceful' },
    { emoji: '❤️', label: 'Romantic', mood: 'romantic and loving' },
    { emoji: '⚡', label: 'Energetic', mood: 'energetic and pumped up' },
    { emoji: '🎯', label: 'Focused', mood: 'focused and determined' },
    { emoji: '😰', label: 'Anxious', mood: 'anxious and worried' },
];

// Mock songs database organized by genre
const MOCK_SONGS = {
    Pop: [
        { id: 'pop1', title: 'Neon Lights', artist: 'Luna Sky', duration: 195 },
        { id: 'pop2', title: 'Dancing in the Rain', artist: 'The Waves', duration: 212 },
        { id: 'pop3', title: 'Electric Heart', artist: 'Maya Sun', duration: 183 },
        { id: 'pop4', title: 'Summer Vibes', artist: 'Coastal Dreams', duration: 228 },
    ],
    Rock: [
        { id: 'rock1', title: 'Thunder Road', artist: 'Steel Phoenix', duration: 267 },
        { id: 'rock2', title: 'Rebellion', artist: 'Midnight Fury', duration: 245 },
        { id: 'rock3', title: 'Edge of Forever', artist: 'Stone Giants', duration: 298 },
        { id: 'rock4', title: 'Wildfire', artist: 'The Outcasts', duration: 234 },
    ],
    'Lo-Fi': [
        { id: 'lofi1', title: 'Rainy Day Café', artist: 'Chill Beats', duration: 180 },
        { id: 'lofi2', title: 'Midnight Study', artist: 'Sleepy Tunes', duration: 195 },
        { id: 'lofi3', title: 'Sunset Dreams', artist: 'Lo-Fi Collective', duration: 210 },
        { id: 'lofi4', title: 'Coffee & Books', artist: 'Ambient Waves', duration: 186 },
    ],
    Classical: [
        { id: 'classical1', title: 'Moonlight Sonata', artist: 'Piano Masters', duration: 345 },
        { id: 'classical2', title: 'Symphony of Dreams', artist: 'Orchestra Ensemble', duration: 412 },
        { id: 'classical3', title: 'Violin Concerto No. 5', artist: 'Vienna Strings', duration: 378 },
        { id: 'classical4', title: 'Nocturne in E Flat', artist: 'Classical Moods', duration: 298 },
    ],
    Jazz: [
        { id: 'jazz1', title: 'Blue Notes', artist: 'Smoky Jazz Quartet', duration: 267 },
        { id: 'jazz2', title: 'Midnight Sax', artist: 'The Jazz Cats', duration: 312 },
        { id: 'jazz3', title: 'Smooth Groove', artist: 'Velvet Jazz', duration: 245 },
        { id: 'jazz4', title: 'City Lights', artist: 'Urban Jazz Collective', duration: 289 },
    ],
    Electronic: [
        { id: 'electronic1', title: 'Pulse', artist: 'Synthwave Dreams', duration: 234 },
        { id: 'electronic2', title: 'Digital Horizon', artist: 'Neon Riders', duration: 256 },
        { id: 'electronic3', title: 'Bass Drop', artist: 'Electric Storm', duration: 198 },
        { id: 'electronic4', title: 'Future Funk', artist: 'Retro Wave', duration: 223 },
    ],
    'R&B': [
        { id: 'rnb1', title: 'Velvet Touch', artist: 'Smooth Soul', duration: 245 },
        { id: 'rnb2', title: 'Midnight Love', artist: 'R&B Collective', duration: 267 },
        { id: 'rnb3', title: 'Golden Hour', artist: 'Soulful Sounds', duration: 234 },
        { id: 'rnb4', title: 'Sweet Melody', artist: 'Harmony', duration: 212 },
    ],
    Ambient: [
        { id: 'ambient1', title: 'Ocean Waves', artist: 'Nature Sounds', duration: 360 },
        { id: 'ambient2', title: 'Forest Rain', artist: 'Peaceful Moments', duration: 420 },
        { id: 'ambient3', title: 'Starlight Meditation', artist: 'Zen Masters', duration: 380 },
        { id: 'ambient4', title: 'Deep Sleep', artist: 'Ambient Dreams', duration: 450 },
    ],
    'Hip-Hop': [
        { id: 'hiphop1', title: 'Street Poetry', artist: 'Urban Voices', duration: 198 },
        { id: 'hiphop2', title: 'Flow State', artist: 'Beat Masters', duration: 212 },
        { id: 'hiphop3', title: 'Rise Up', artist: 'The Movement', duration: 234 },
        { id: 'hiphop4', title: 'Night Drive', artist: 'City Beats', duration: 189 },
    ],
    Indie: [
        { id: 'indie1', title: 'Wanderlust', artist: 'The Drifters', duration: 245 },
        { id: 'indie2', title: 'Autumn Leaves', artist: 'Folk Tales', duration: 223 },
        { id: 'indie3', title: 'Coffee Shop Blues', artist: 'Acoustic Hearts', duration: 198 },
        { id: 'indie4', title: 'Sunset Boulevard', artist: 'Indie Collective', duration: 267 },
    ],
    Metal: [
        { id: 'metal1', title: 'Iron Storm', artist: 'Dark Thunder', duration: 312 },
        { id: 'metal2', title: 'Rage', artist: 'Chaos Theory', duration: 289 },
        { id: 'metal3', title: 'Inferno', artist: 'Burning Fury', duration: 334 },
        { id: 'metal4', title: 'Aftermath', artist: 'Steel Warriors', duration: 298 },
    ],
    Country: [
        { id: 'country1', title: 'Open Road', artist: 'Southern Wind', duration: 234 },
        { id: 'country2', title: 'Heartland', artist: 'Country Stars', duration: 212 },
        { id: 'country3', title: 'Dusty Trails', artist: 'Nashville Nights', duration: 256 },
        { id: 'country4', title: 'Home Again', artist: 'Folk Country', duration: 223 },
    ],
};

// Default songs for when genre doesn't match
const DEFAULT_SONGS = [
    { id: 'default1', title: 'Peaceful Journey', artist: 'Various Artists', duration: 234 },
    { id: 'default2', title: 'Mood Melody', artist: 'MoodSync Mix', duration: 212 },
    { id: 'default3', title: 'Emotional Flow', artist: 'AI Curated', duration: 198 },
    { id: 'default4', title: 'Harmony', artist: 'Blend Masters', duration: 223 },
];

/**
 * Generate a playlist based on recommended genres
 * @param {string[]} genres - Array of genre names
 * @returns {Array} - Array of song objects
 */
export function generatePlaylist(genres) {
    if (!genres || genres.length === 0) {
        return DEFAULT_SONGS;
    }

    const playlist = [];
    const addedIds = new Set();

    // Get songs from each genre
    genres.forEach(genre => {
        const genreKey = Object.keys(MOCK_SONGS).find(
            key => key.toLowerCase() === genre.toLowerCase() ||
                genre.toLowerCase().includes(key.toLowerCase()) ||
                key.toLowerCase().includes(genre.toLowerCase())
        );

        if (genreKey && MOCK_SONGS[genreKey]) {
            MOCK_SONGS[genreKey].forEach(song => {
                if (!addedIds.has(song.id)) {
                    playlist.push({ ...song, genre: genreKey });
                    addedIds.add(song.id);
                }
            });
        }
    });

    // If no matching genres found, use default songs
    if (playlist.length === 0) {
        return DEFAULT_SONGS.map(song => ({ ...song, genre: 'Mixed' }));
    }

    // Shuffle the playlist
    return shuffleArray(playlist);
}

/**
 * Shuffle an array using Fisher-Yates algorithm
 * @param {Array} array - Array to shuffle
 * @returns {Array} - Shuffled array
 */
export function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * Format duration from seconds to MM:SS
 * @param {number} seconds - Duration in seconds
 * @returns {string} - Formatted time string
 */
export function formatDuration(seconds) {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// LocalStorage keys
const STORAGE_KEYS = {
    MOOD_HISTORY: 'moodsync_mood_history',
    THEME: 'moodsync_theme',
};

/**
 * Save mood analysis to history in localStorage
 * @param {Object} moodData - The mood analysis result
 * @param {string} userInput - The original user input
 * @param {number} intensity - The mood intensity
 */
export function saveMoodToHistory(moodData, userInput, intensity) {
    try {
        const history = getMoodHistory();
        const entry = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            userInput,
            intensity,
            ...moodData,
        };

        // Add to beginning of array (newest first)
        history.unshift(entry);

        // Keep only last 50 entries
        const trimmedHistory = history.slice(0, 50);

        localStorage.setItem(STORAGE_KEYS.MOOD_HISTORY, JSON.stringify(trimmedHistory));
        return entry;
    } catch (error) {
        console.error('Failed to save mood to history:', error);
        return null;
    }
}

/**
 * Get mood history from localStorage
 * @returns {Array} - Array of mood history entries
 */
export function getMoodHistory() {
    try {
        const history = localStorage.getItem(STORAGE_KEYS.MOOD_HISTORY);
        return history ? JSON.parse(history) : [];
    } catch (error) {
        console.error('Failed to get mood history:', error);
        return [];
    }
}

/**
 * Clear mood history from localStorage
 */
export function clearMoodHistory() {
    try {
        localStorage.removeItem(STORAGE_KEYS.MOOD_HISTORY);
        return true;
    } catch (error) {
        console.error('Failed to clear mood history:', error);
        return false;
    }
}

/**
 * Get mood statistics from history
 * @returns {Object} - Statistics about mood history
 */
export function getMoodStatistics() {
    const history = getMoodHistory();

    if (history.length === 0) {
        return {
            totalEntries: 0,
            mostCommonMood: null,
            averageIntensity: 0,
            moodBreakdown: {},
            energyBreakdown: { Low: 0, Medium: 0, High: 0 },
            valenceBreakdown: { Positive: 0, Neutral: 0, Negative: 0 },
        };
    }

    // Count mood types
    const moodCounts = {};
    const energyCounts = { Low: 0, Medium: 0, High: 0 };
    const valenceCounts = { Positive: 0, Neutral: 0, Negative: 0 };
    let totalIntensity = 0;

    history.forEach(entry => {
        // Count mood types
        const mood = entry.moodType || 'Unknown';
        moodCounts[mood] = (moodCounts[mood] || 0) + 1;

        // Count energy levels
        if (entry.energyLevel && energyCounts[entry.energyLevel] !== undefined) {
            energyCounts[entry.energyLevel]++;
        }

        // Count valence
        if (entry.valence && valenceCounts[entry.valence] !== undefined) {
            valenceCounts[entry.valence]++;
        }

        // Sum intensity
        totalIntensity += entry.intensity || 5;
    });

    // Find most common mood
    const mostCommonMood = Object.entries(moodCounts).reduce(
        (max, [mood, count]) => count > max.count ? { mood, count } : max,
        { mood: null, count: 0 }
    );

    return {
        totalEntries: history.length,
        mostCommonMood: mostCommonMood.mood,
        averageIntensity: Math.round((totalIntensity / history.length) * 10) / 10,
        moodBreakdown: moodCounts,
        energyBreakdown: energyCounts,
        valenceBreakdown: valenceCounts,
    };
}

/**
 * Get theme preference from localStorage
 * @returns {string} - 'dark' or 'light'
 */
export function getThemePreference() {
    try {
        const theme = localStorage.getItem(STORAGE_KEYS.THEME);
        if (theme) return theme;

        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'dark'; // Default to dark mode
    } catch (error) {
        return 'dark';
    }
}

/**
 * Save theme preference to localStorage
 * @param {string} theme - 'dark' or 'light'
 */
export function saveThemePreference(theme) {
    try {
        localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (error) {
        console.error('Failed to save theme preference:', error);
    }
}

/**
 * Get valence color class based on valence type
 * @param {string} valence - 'Positive', 'Neutral', or 'Negative'
 * @returns {string} - CSS class name
 */
export function getValenceColorClass(valence) {
    switch (valence) {
        case 'Positive':
            return 'badge-positive';
        case 'Negative':
            return 'badge-negative';
        default:
            return 'badge-neutral';
    }
}

/**
 * Get energy gradient class based on energy level
 * @param {string} energyLevel - 'Low', 'Medium', or 'High'
 * @returns {string} - CSS class name
 */
export function getEnergyGradientClass(energyLevel) {
    switch (energyLevel) {
        case 'High':
            return 'gradient-high-energy';
        case 'Low':
            return 'gradient-low-energy';
        default:
            return 'gradient-medium-energy';
    }
}

/**
 * Sanitize user input to prevent XSS
 * @param {string} input - User input string
 * @returns {string} - Sanitized string
 */
export function sanitizeInput(input) {
    if (!input) return '';
    return input
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .trim()
        .slice(0, 500); // Limit length
}

/**
 * Format timestamp to relative time
 * @param {string} isoString - ISO timestamp string
 * @returns {string} - Relative time string
 */
export function formatRelativeTime(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;

    return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
    });
}

export default {
    MOOD_EMOJIS,
    generatePlaylist,
    shuffleArray,
    formatDuration,
    saveMoodToHistory,
    getMoodHistory,
    clearMoodHistory,
    getMoodStatistics,
    getThemePreference,
    saveThemePreference,
    getValenceColorClass,
    getEnergyGradientClass,
    sanitizeInput,
    formatRelativeTime,
};
