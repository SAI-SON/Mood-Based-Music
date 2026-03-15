export const MOOD_OPTIONS = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😄',
    color: 'from-yellow-400 to-orange-500',
    genre: 'pop',
    query: 'happy pop hits',
    relatedMoods: ['party', 'workout'],
  },
  {
    id: 'sad',
    label: 'Sad',
    emoji: '😢',
    color: 'from-blue-500 to-indigo-600',
    genre: 'acoustic',
    query: 'sad acoustic songs',
    relatedMoods: ['relax', 'focus'],
  },
  {
    id: 'relax',
    label: 'Relax',
    emoji: '😌',
    color: 'from-emerald-400 to-cyan-500',
    genre: 'chill',
    query: 'chill relax music',
    relatedMoods: ['focus', 'sad'],
  },
  {
    id: 'workout',
    label: 'Workout',
    emoji: '💪',
    color: 'from-rose-500 to-red-600',
    genre: 'edm',
    query: 'workout edm gym mix',
    relatedMoods: ['happy', 'party'],
  },
  {
    id: 'party',
    label: 'Party',
    emoji: '🥳',
    color: 'from-fuchsia-500 to-pink-600',
    genre: 'dance',
    query: 'party dance anthems',
    relatedMoods: ['happy', 'workout'],
  },
  {
    id: 'focus',
    label: 'Focus',
    emoji: '🎯',
    color: 'from-slate-500 to-zinc-700',
    genre: 'classical',
    query: 'focus classical instrumental',
    relatedMoods: ['relax', 'sad'],
  },
];

export const MUSIC_LANGUAGES = ['tamil', 'telugu', 'hindi', 'malayalam', 'english'];

const RELATED_LANGUAGE_MAP = {
  tamil: ['telugu', 'malayalam', 'hindi'],
  telugu: ['tamil', 'hindi', 'english'],
  hindi: ['tamil', 'telugu', 'english'],
  malayalam: ['tamil', 'telugu', 'hindi'],
  english: ['tamil', 'hindi', 'telugu'],
};

export function getMoodById(moodId) {
  return MOOD_OPTIONS.find((mood) => mood.id === moodId) || null;
}

export function mapMoodToQuery(moodId) {
  const mood = getMoodById(moodId);
  return mood?.query || 'top hits';
}

export function getRelatedLanguages(language) {
  return RELATED_LANGUAGE_MAP[language] || RELATED_LANGUAGE_MAP.tamil;
}

export function getMoodLanguageProfile(moodId, preferredLanguage = 'tamil') {
  const mood = getMoodById(moodId);
  if (!mood) {
    return {
      genre: 'pop',
      language: preferredLanguage,
      relatedLanguages: getRelatedLanguages(preferredLanguage),
      relatedMoods: ['party', 'workout'],
    };
  }

  return {
    genre: mood.genre,
    language: preferredLanguage,
    relatedLanguages: getRelatedLanguages(preferredLanguage),
    relatedMoods: mood.relatedMoods,
  };
}

export function getRelatedMoodProfiles(moodId) {
  const mood = getMoodById(moodId);
  if (!mood?.relatedMoods?.length) return [];

  return mood.relatedMoods
    .map((relatedMoodId) => getMoodById(relatedMoodId))
    .filter(Boolean)
    .map((relatedMood) => ({
      id: relatedMood.id,
      genre: relatedMood.genre,
    }));
}

export function suggestMoodFromText(text) {
  const input = text.toLowerCase();

  const moodKeywordMap = {
    happy: ['happy', 'joy', 'excited', 'great', 'awesome', 'cheerful'],
    sad: ['sad', 'down', 'cry', 'lonely', 'heartbroken', 'upset'],
    relax: ['relax', 'calm', 'peaceful', 'slow', 'unwind', 'sleepy'],
    workout: ['workout', 'gym', 'run', 'push', 'training', 'energetic'],
    party: ['party', 'dance', 'club', 'celebrate', 'weekend', 'fun'],
    focus: ['focus', 'study', 'work', 'read', 'code', 'deep'],
  };

  let bestMood = 'focus';
  let bestScore = -1;

  Object.entries(moodKeywordMap).forEach(([mood, keywords]) => {
    const score = keywords.reduce((acc, keyword) => (input.includes(keyword) ? acc + 1 : acc), 0);
    if (score > bestScore) {
      bestMood = mood;
      bestScore = score;
    }
  });

  return bestMood;
}