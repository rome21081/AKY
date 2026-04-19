import { Play, Pause, SkipForward, Heart } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export function MiniPlayer() {
  const { currentTrack, isPlaying, togglePlay, nextTrack } = usePlayer();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  if (!currentTrack) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="fixed bottom-16 lg:bottom-0 left-0 right-0 lg:left-64 z-40 bg-neutral-900 text-white shadow-2xl cursor-pointer"
        onClick={() => navigate('/now-playing')}
      >
        <div className="max-w-full lg:max-w-none mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Album Cover */}
            <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.album}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Track Info */}
            <div className="flex-1 min-w-0">
              <h4 className="truncate text-sm">{currentTrack.title}</h4>
              <p className="truncate text-xs text-neutral-400">
                {currentTrack.artist}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={e => {
                  e.stopPropagation();
                  setIsFavorite(!isFavorite);
                }}
                className="p-2"
              >
                <Heart
                  size={20}
                  fill={isFavorite ? 'currentColor' : 'none'}
                  className={isFavorite ? 'text-violet-500' : ''}
                />
              </button>

              <button
                onClick={e => {
                  e.stopPropagation();
                  togglePlay();
                }}
                className="p-2"
              >
                {isPlaying ? (
                  <Pause size={24} fill="white" />
                ) : (
                  <Play size={24} fill="white" />
                )}
              </button>

              <button
                onClick={e => {
                  e.stopPropagation();
                  nextTrack();
                }}
                className="p-2"
              >
                <SkipForward size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}