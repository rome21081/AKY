import React, { createContext, useContext, useState, useRef } from 'react';
import { Track } from '../data/mockData';

interface PlayerContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  isShuffle: boolean;
  isRepeat: boolean;
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  setCurrentTime: (time: number) => void;
  queue: Track[];
  setQueue: (tracks: Track[]) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [queue, setQueue] = useState<Track[]>([]);

  // 🎧 AUDIO ENGINE
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // ▶ PLAY TRACK (MAIN FIX)
  const playTrack = (track: Track) => {
    setCurrentTrack(track);
    setCurrentTime(0);

    // stop previous audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }

    // create new audio instance
    const audio = new Audio(track.audioUrl);
    audioRef.current = audio;

    audio.play().catch((err) => {
      console.log('Audio play error:', err);
    });

    setIsPlaying(true);

    // auto next when ended
    audio.onended = () => {
      nextTrack();
    };
  };

  // ⏯ TOGGLE PLAY
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.log('Audio play error:', err);
      });
    }

    setIsPlaying((prev) => !prev);
  };

  // ⏭ NEXT TRACK
  const nextTrack = () => {
    if (queue.length === 0 || !currentTrack) return;

    const currentIndex = queue.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % queue.length;

    playTrack(queue[nextIndex]);
  };

  // ⏮ PREVIOUS TRACK
  const previousTrack = () => {
    if (queue.length === 0 || !currentTrack) return;

    const currentIndex = queue.findIndex((t) => t.id === currentTrack.id);
    const previousIndex =
      currentIndex === 0 ? queue.length - 1 : currentIndex - 1;

    playTrack(queue[previousIndex]);
  };

  // 🔀 SHUFFLE
  const toggleShuffle = () => {
    setIsShuffle((prev) => !prev);
  };

  // 🔁 REPEAT
  const toggleRepeat = () => {
    setIsRepeat((prev) => !prev);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        currentTime,
        isShuffle,
        isRepeat,
        playTrack,
        togglePlay,
        nextTrack,
        previousTrack,
        toggleShuffle,
        toggleRepeat,
        setCurrentTime,
        queue,
        setQueue,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

// Hook
export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return context;
}