import axios from 'axios';
import { mapMoodToQuery } from '../utils/moodMapping';

const API_TIMEOUT = 12000;

const deezerClient = axios.create({
  timeout: API_TIMEOUT,
});

function deezerSearchUrl(query) {
  const baseUrl = `https://api.deezer.com/search?q=${encodeURIComponent(query)}`;
  return `https://corsproxy.io/?${encodeURIComponent(baseUrl)}`;
}

function normalizeTrack(track) {
  return {
    id: track.id,
    title: track.title,
    artist: track.artist?.name || 'Unknown Artist',
    album: track.album?.title || 'Unknown Album',
    cover: track.album?.cover_medium || track.album?.cover || '',
    preview: track.preview || '',
    link: track.link || '',
  };
}

async function fetchTracksByQuery(query, limit = 18) {
  const response = await deezerClient.get(deezerSearchUrl(query));
  const tracks = response.data?.data || [];
  return tracks.slice(0, limit).map(normalizeTrack);
}

export async function fetchSongsByMood(moodId) {
  try {
    const query = mapMoodToQuery(moodId);
    return await fetchTracksByQuery(query, 24);
  } catch {
    throw new Error('Unable to fetch songs for this mood. Please try again.');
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
    return await fetchTracksByQuery('top hits 2026', 12);
  } catch {
    throw new Error('Unable to load trending songs.');
  }
}

export async function fetchPopularArtists() {
  const result = await fetchTracksByQuery('viral artists', 24);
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