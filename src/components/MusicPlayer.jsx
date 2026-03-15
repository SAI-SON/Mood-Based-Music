import { useEffect, useMemo, useRef, useState } from 'react';

function formatClock(value) {
  if (!Number.isFinite(value)) return '0:00';
  const mins = Math.floor(value / 60);
  const secs = Math.floor(value % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function MusicPlayer({ currentSong, t }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoaded = () => setDuration(audio.duration || 30);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong?.preview) return;

    audio.src = currentSong.preview;
    audio.currentTime = 0;
    setCurrentTime(0);
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [currentSong]);

  const progress = useMemo(() => {
    if (!duration) return 0;
    return (currentTime / duration) * 100;
  }, [currentTime, duration]);

  const togglePlayPause = async () => {
    const audio = audioRef.current;
    if (!audio || !currentSong?.preview) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const stopPlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.currentTime = 0;
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const handleSeek = (event) => {
    const audio = audioRef.current;
    if (!audio) return;
    const newTime = Number(event.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/80 p-4 backdrop-blur-xl">
      <audio ref={audioRef} preload="metadata" />
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <p className="truncate text-sm text-slate-300">{t.nowPlaying}</p>
          <p className="truncate text-base font-bold text-white">
            {currentSong ? `${currentSong.title} - ${currentSong.artist}` : t.pickSongToStart}
          </p>
        </div>

        <div className="flex flex-1 items-center gap-3 md:max-w-xl">
          <button
            type="button"
            onClick={togglePlayPause}
            className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-black hover:bg-emerald-400"
          >
            {isPlaying ? t.pause : t.play}
          </button>
          <button
            type="button"
            onClick={stopPlayback}
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white hover:bg-white/10"
          >
            {t.stop}
          </button>

          <span className="w-12 text-xs text-slate-300">{formatClock(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 30}
            step="0.1"
            value={currentTime}
            onChange={handleSeek}
            className="h-2 w-full cursor-pointer accent-cyan-400"
          />
          <span className="w-12 text-xs text-slate-300">{formatClock(duration)}</span>
        </div>

        <div className="hidden text-xs text-cyan-300 md:block">{Math.round(progress)}%</div>
      </div>
    </div>
  );
}
