import axios from 'axios';
import { getMoodLanguageProfile, getRelatedMoodProfiles } from '../utils/moodMapping';

const API_TIMEOUT = 12000;
const ITUNES_BASE_URL = 'https://itunes.apple.com/search';
const DEFAULT_COUNTRY = 'IN';

const itunesClient = axios.create({
  timeout: API_TIMEOUT,
});

function normalizeTrack(track, index = 0) {
  const artwork = track.artworkUrl100 || track.artworkUrl60 || track.artworkUrl30 || '';

  return {
    id: track.trackId || track.collectionId || `${track.artistName || 'artist'}-${index}`,
    title: track.trackName || 'Unknown Track',
    artist: track.artistName || 'Unknown Artist',
    album: track.collectionName || 'Unknown Album',
    cover: artwork,
    preview: track.previewUrl || '',
    link: track.trackViewUrl || track.collectionViewUrl || '',
  };
}

async function fetchTracksByQuery(query, limit = 18) {
  const response = await itunesClient.get(ITUNES_BASE_URL, {
    params: {
      term: query,
      media: 'music',
      entity: 'song',
      limit,
      country: DEFAULT_COUNTRY,
    },
  });

  const tracks = response.data?.results || [];
  return tracks.map((track, index) => normalizeTrack(track, index));
}

function mergeUniqueSongs(songGroups) {
  const byId = new Map();

  songGroups.flat().forEach((song) => {
    if (!byId.has(song.id)) {
      byId.set(song.id, song);
    }
  });

  return Array.from(byId.values());
}

function buildMoodLanguageTerms(genre, primaryLanguage, relatedLanguages = []) {
  return [
    `${primaryLanguage} ${genre} songs`,
    `${primaryLanguage} ${genre} hits`,
    ...relatedLanguages.map((language) => `${language} ${genre} songs`),
  ];
}

export async function fetchSongsByMood(moodId) {
  try {
    const profile = getMoodLanguageProfile(moodId, 'tamil');
    const relatedMoodProfiles = getRelatedMoodProfiles(moodId);

    const primaryTerms = buildMoodLanguageTerms(
      profile.genre,
      profile.language,
      profile.relatedLanguages,
    );

    const relatedMoodTerms = relatedMoodProfiles.flatMap((relatedMood) =>
      buildMoodLanguageTerms(
        relatedMood.genre,
        relatedMood.language,
        relatedMood.relatedLanguages,
      ),
    );

    const [primarySongs, ...otherSongs] = await Promise.all([
      ...primaryTerms.map((term, index) => fetchTracksByQuery(term, index === 0 ? 10 : 4)),
      ...relatedMoodTerms.map((term) => fetchTracksByQuery(term, 3)),
    ]);

    const mergedSongs = mergeUniqueSongs([primarySongs, ...otherSongs]).slice(0, 30);

    if (mergedSongs.length) {
      return mergedSongs;
    }

    // Fallback to ensure users still get Tamil recommendations in low-result cases.
    return await fetchTracksByQuery('tamil hit songs', 18);
  } catch {
    throw new Error('Unable to fetch songs for this mood. Please try again.');
  }
}

export async function fetchSongsByMoodAndLanguage(moodId, selectedLanguage = 'tamil') {
  try {
    const profile = getMoodLanguageProfile(moodId, selectedLanguage);
    const relatedMoodProfiles = getRelatedMoodProfiles(moodId);

    const primaryTerms = buildMoodLanguageTerms(profile.genre, profile.language, []);
    const relatedMoodTerms = relatedMoodProfiles.flatMap((relatedMood) =>
      buildMoodLanguageTerms(relatedMood.genre, profile.language, []),
    );
    const relatedLanguageTerms = buildMoodLanguageTerms(
      profile.genre,
      profile.language,
      profile.relatedLanguages,
    ).slice(2);

    const [primarySongs, relatedMoodSongs, relatedLanguageSongs] = await Promise.all([
      Promise.all(primaryTerms.map((term, index) => fetchTracksByQuery(term, index === 0 ? 10 : 5))),
      Promise.all(relatedMoodTerms.map((term) => fetchTracksByQuery(term, 4))),
      Promise.all(relatedLanguageTerms.map((term) => fetchTracksByQuery(term, 4))),
    ]);

    const mergedSongs = mergeUniqueSongs([
      ...primarySongs,
      ...relatedMoodSongs,
      ...relatedLanguageSongs,
    ]).slice(0, 36);

    if (mergedSongs.length) {
      return mergedSongs;
    }

    return await fetchTracksByQuery(`${selectedLanguage} hit songs`, 18);
  } catch {
    throw new Error('Unable to fetch songs for this mood and language. Please try again.');
  }
}

export async function searchSongs(term) {
  try {
    return await fetchTracksByQuery(term, 24);
  } catch {
    throw new Error('Unable to search songs right now.');
  }
}

export async function fetchTrendingSongs() {
  try {
    return await fetchTracksByQuery('tamil top hits', 12);
  } catch {
    throw new Error('Unable to load trending songs.');
  }
}

export async function fetchPopularArtists() {
  const result = await fetchTracksByQuery('tamil viral artists', 24);
  const uniqueArtists = [];
  const seen = new Set();

  result.forEach((song) => {
    if (!seen.has(song.artist)) {
      uniqueArtists.push(song.artist);
      seen.add(song.artist);
    }
  });

  return uniqueArtists.slice(0, 8);
}