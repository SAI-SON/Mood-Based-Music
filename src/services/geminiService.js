/**
 * Gemini AI Service
 * Handles all communication with the Google Gemini API for mood analysis
 */

import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API with the API key from environment variables
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

/**
 * Analyzes the user's mood using Gemini AI
 * @param {string} moodText - The user's mood description
 * @param {number} intensity - Mood intensity from 1-10
 * @returns {Promise<Object>} - Structured mood analysis result
 */
export async function analyzeMood(moodText, intensity) {
    // Validate input
    if (!moodText || moodText.trim() === '') {
        throw new Error('Mood text cannot be empty');
    }

    // Construct the prompt for Gemini
    const prompt = `
User mood input: ${moodText}
Mood intensity: ${intensity}/10

Analyze the emotional state deeply. Consider the nuances of the emotion and its intensity level.

Return STRICT JSON format with no additional text, markdown, or code blocks:

{
  "moodType": "A single word or short phrase describing the primary mood (e.g., 'Melancholic', 'Euphoric', 'Anxious', 'Peaceful')",
  "emotionalInsight": "A 2-3 sentence deep analysis of what the user might be experiencing emotionally. Be empathetic and insightful.",
  "energyLevel": "Low | Medium | High",
  "valence": "Positive | Neutral | Negative",
  "recommendedGenres": ["Array of 4-6 music genres that match this mood"],
  "recommendedInstruments": ["Array of 3-5 instruments that would resonate with this mood"],
  "playlistTheme": "A creative, evocative title for a playlist matching this mood",
  "suggestedActivities": ["Array of 3-4 activities that complement this mood"],
  "colorPalette": "A description of colors that represent this mood (e.g., 'Deep purples, soft blues, and twilight grays')",
  "tempoRange": "A BPM range like '60-80 BPM' or '120-140 BPM' that matches the mood energy",
  "musicDescription": "A poetic 1-2 sentence description of what kind of music would best suit this emotional state"
}

IMPORTANT: Return ONLY the JSON object. No markdown code blocks, no explanations, no additional text.`;

    try {
        // Get the generative model
        const model = genAI.getGenerativeModel({
            model: 'gemini-1.5-flash',
            generationConfig: {
                temperature: 0.7,
                topP: 0.9,
                topK: 40,
                maxOutputTokens: 1024,
            }
        });

        // Generate content
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean the response - remove any markdown code blocks if present
        let cleanedText = text.trim();

        // Remove markdown code blocks if present
        if (cleanedText.startsWith('```json')) {
            cleanedText = cleanedText.slice(7);
        } else if (cleanedText.startsWith('```')) {
            cleanedText = cleanedText.slice(3);
        }

        if (cleanedText.endsWith('```')) {
            cleanedText = cleanedText.slice(0, -3);
        }

        cleanedText = cleanedText.trim();

        // Parse the JSON response
        const moodAnalysis = JSON.parse(cleanedText);

        // Validate required fields
        const requiredFields = [
            'moodType', 'emotionalInsight', 'energyLevel', 'valence',
            'recommendedGenres', 'playlistTheme', 'tempoRange', 'musicDescription'
        ];

        for (const field of requiredFields) {
            if (!moodAnalysis[field]) {
                throw new Error(`Missing required field: ${field}`);
            }
        }

        // Ensure arrays are arrays
        if (!Array.isArray(moodAnalysis.recommendedGenres)) {
            moodAnalysis.recommendedGenres = [moodAnalysis.recommendedGenres];
        }
        if (!Array.isArray(moodAnalysis.recommendedInstruments)) {
            moodAnalysis.recommendedInstruments = moodAnalysis.recommendedInstruments
                ? [moodAnalysis.recommendedInstruments]
                : ['Piano', 'Guitar', 'Strings'];
        }
        if (!Array.isArray(moodAnalysis.suggestedActivities)) {
            moodAnalysis.suggestedActivities = moodAnalysis.suggestedActivities
                ? [moodAnalysis.suggestedActivities]
                : ['Listen to music', 'Take a walk', 'Journal your thoughts'];
        }

        return moodAnalysis;
    } catch (error) {
        console.error('Gemini API Error:', error);

        const errorMsg = error.message?.toLowerCase() || '';

        // Handle specific error types
        if (errorMsg.includes('api key') || errorMsg.includes('api_key_invalid')) {
            throw new Error('Invalid or missing API key. Please check your VITE_GEMINI_API_KEY in .env file.');
        }
        if (errorMsg.includes('quota') || errorMsg.includes('rate limit')) {
            throw new Error('API quota exceeded. Please try again later or use a different API key.');
        }
        if (errorMsg.includes('blocked') || errorMsg.includes('safety')) {
            throw new Error('Content was blocked by safety filters. Try rephrasing your mood description.');
        }
        if (error.name === 'SyntaxError' || errorMsg.includes('json')) {
            throw new Error('Failed to parse AI response. Please try again.');
        }
        if (errorMsg.includes('failed to fetch') || errorMsg.includes('networkerror') || errorMsg.includes('network')) {
            throw new Error('Network error. Please check your internet connection and try again.');
        }
        if (errorMsg.includes('timeout')) {
            throw new Error('Request timed out. Please try again.');
        }

        // Re-throw with the actual error message for debugging
        throw new Error(`AI Error: ${error.message || 'Unknown error occurred. Please try again.'}`);
    }
}

/**
 * Retry wrapper for API calls
 * @param {Function} fn - The async function to retry
 * @param {number} maxRetries - Maximum number of retries
 * @param {number} delay - Delay between retries in ms
 */
export async function withRetry(fn, maxRetries = 3, delay = 1000) {
    let lastError;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;

            // Don't retry on validation errors
            if (error.message.includes('API key') || error.message.includes('empty')) {
                throw error;
            }

            if (attempt < maxRetries) {
                await new Promise(resolve => setTimeout(resolve, delay * attempt));
            }
        }
    }

    throw lastError;
}

export default { analyzeMood, withRetry };
