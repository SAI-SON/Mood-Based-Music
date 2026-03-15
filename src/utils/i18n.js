const BASE_TRANSLATIONS = {
	appTagline: 'Mood Based Music Recommendation',
	navHome: 'Home',
	navRecommendations: 'Recommendations',
	navFavorites: 'Favorites',
	language: 'Language',
	heroTitle: 'Turn your mood into the perfect soundtrack.',
	heroDesc:
		'Pick your vibe and Moodify fetches matching tracks from a real music API with ready-to-play previews.',
	currentMood: 'Current mood',
	selectMood: 'Select your mood',
	musicLanguageTitle: 'Select music language',
	musicLanguageDesc:
		'Choose your preferred language. Recommendations blend selected mood, related moods, and related languages.',
	selectedMusicLanguage: 'Music language',
	relatedLanguagesLabel: 'Related languages',
	aiSuggestionTitle: 'AI mood suggestion',
	aiSuggestionDesc: 'Describe how you feel and get a mood recommendation.',
	aiSuggestionPlaceholder: 'Example: I need calm music to focus while coding tonight',
	suggestMood: 'Suggest Mood',
	suggestedMood: 'Suggested mood',
	moodAnalytics: 'Mood Analytics',
	trendingSongs: 'Trending songs',
	loadingTrending: 'Loading trending tracks...',
	recommendationsTitle: 'Music Recommendations',
	showingMoodTracks: (moodLabel) => `Showing ${moodLabel.toLowerCase()} tracks.`,
	recommendationsLanguageNote:
		'Tamil-first recommendations blended with related songs from nearby moods and related languages.',
	chooseMoodOrSearch: 'Choose a mood from Home or search tracks below.',
	loadingRecommendations: 'Loading recommendations...',
	noSongsFound: 'No songs found yet. Pick a mood on Home or use search.',
	favoritesTitle: 'Favorites Playlist',
	favoritesDesc: 'Your saved tracks stay on this device using localStorage.',
	noFavorites: 'No favorites yet. Add songs from Trending or Recommendations.',
	searchPlaceholder: 'Search songs or artists',
	search: 'Search',
	searching: 'Searching...',
	playPreview: 'Play Preview',
	noPreview: 'No Preview',
	saved: 'Saved',
	favorite: 'Favorite',
	nowPlaying: 'Now Playing',
	pickSongToStart: 'Pick a song to start',
	play: 'Play',
	pause: 'Pause',
	stop: 'Stop',
};

const HINDI_TRANSLATIONS = {
	appTagline: 'मूड के आधार पर संगीत सुझाव',
	navHome: 'होम',
	navRecommendations: 'सुझाव',
	navFavorites: 'फेवरेट्स',
	language: 'भाषा',
	heroTitle: 'अपने मूड को सही साउंडट्रैक में बदलें।',
	heroDesc: 'अपना वाइब चुनें और Moodify असली म्यूजिक API से मैचिंग गाने लाता है।',
	currentMood: 'वर्तमान मूड',
	selectMood: 'अपना मूड चुनें',
	musicLanguageTitle: 'संगीत भाषा चुनें',
	musicLanguageDesc:
		'अपनी पसंदीदा भाषा चुनें। सुझाव चयनित मूड, संबंधित मूड और संबंधित भाषाओं का मिश्रण हैं।',
	selectedMusicLanguage: 'संगीत भाषा',
	relatedLanguagesLabel: 'संबंधित भाषाएं',
	aiSuggestionTitle: 'AI मूड सुझाव',
	aiSuggestionDesc: 'आप कैसा महसूस कर रहे हैं लिखें और मूड सुझाव पाएं।',
	aiSuggestionPlaceholder: 'उदाहरण: आज रात कोडिंग के लिए शांत संगीत चाहिए',
	suggestMood: 'मूड सुझाएं',
	suggestedMood: 'सुझाया गया मूड',
	moodAnalytics: 'मूड एनालिटिक्स',
	trendingSongs: 'ट्रेंडिंग गाने',
	loadingTrending: 'ट्रेंडिंग गाने लोड हो रहे हैं...',
	recommendationsTitle: 'म्यूजिक सुझाव',
	showingMoodTracks: (moodLabel) => `${moodLabel.toLowerCase()} ट्रैक्स दिखाए जा रहे हैं।`,
	recommendationsLanguageNote:
		'तमिल प्राथमिकता के साथ संबंधित मूड और संबंधित भाषाओं के गानों का मिश्रण।',
	chooseMoodOrSearch: 'होम से मूड चुनें या नीचे खोजें।',
	loadingRecommendations: 'सुझाव लोड हो रहे हैं...',
	noSongsFound: 'अभी कोई गाने नहीं मिले। होम से मूड चुनें या खोज करें।',
	favoritesTitle: 'फेवरेट्स प्लेलिस्ट',
	favoritesDesc: 'आपके सेव किए गए गाने localStorage में इसी डिवाइस पर रहते हैं।',
	noFavorites: 'अभी कोई फेवरेट नहीं। ट्रेंडिंग या सुझाव से गाने जोड़ें।',
	searchPlaceholder: 'गाने या आर्टिस्ट खोजें',
	search: 'खोजें',
	searching: 'खोज जारी है...',
	playPreview: 'प्रीव्यू चलाएं',
	noPreview: 'प्रीव्यू नहीं',
	saved: 'सेव्ड',
	favorite: 'फेवरेट',
	nowPlaying: 'अभी चल रहा है',
	pickSongToStart: 'शुरू करने के लिए गाना चुनें',
	play: 'चलाएं',
	pause: 'रोकें',
	stop: 'बंद करें',
};

const MOOD_LABELS = {
	en: {
		happy: 'Happy',
		sad: 'Sad',
		relax: 'Relax',
		workout: 'Workout',
		party: 'Party',
		focus: 'Focus',
	},
	hi: {
		happy: 'खुश',
		sad: 'उदास',
		relax: 'रिलैक्स',
		workout: 'वर्कआउट',
		party: 'पार्टी',
		focus: 'फोकस',
	},
};

export const SUPPORTED_LANGUAGES = [
	{ value: 'en', label: 'English' },
	{ value: 'hi', label: 'Hindi' },
];

export function getTranslation(language) {
	if (language === 'hi') {
		return HINDI_TRANSLATIONS;
	}
	return BASE_TRANSLATIONS;
}

export function getMoodLabel(moodId, language) {
	return MOOD_LABELS[language]?.[moodId] || MOOD_LABELS.en[moodId] || moodId;
}
