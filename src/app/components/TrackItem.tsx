import { Play, Heart, MoreVertical } from 'lucide-react';
import { Track, formatDuration, mockTracks } from '../data/mockData';
import { Link, useLocation } from "react-router-dom";
import { usePlayer } from "../context/PlayerContext";
import { useState } from 'react';

interface TrackItemProps {
  track: Track;
  showAlbumCover?: boolean;
  index?: number;
}

export function TrackItem({ track, showAlbumCover = true, index }: TrackItemProps) {
  const { playTrack, setQueue } = usePlayer();
  const [isFavorite, setIsFavorite] = useState(false);
  const location = useLocation();

  const handlePlay = () => {
    setQueue(mockTracks);
    playTrack(track);
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-colors group">
      
      {/* Album Cover / Index */}
      {showAlbumCover ? (
        <div
          className="relative w-12 h-12 rounded-md overflow-hidden flex-shrink-0 cursor-pointer group"
          onClick={handlePlay}
        >
          <img
            src={track.coverUrl}
            alt={track.album}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Play size={20} fill="white" stroke="white" />
          </div>
        </div>
      ) : (
        <div className="w-8 text-center text-neutral-500 dark:text-neutral-400">
          {index !== undefined ? index + 1 : ''}
        </div>
      )}

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-neutral-900 dark:text-white truncate">
          {track.title}
        </h4>
        <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">
          {track.artist}
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        
        {/* Favorite */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={`opacity-0 group-hover:opacity-100 transition-opacity ${
            isFavorite
              ? 'text-violet-600 dark:text-violet-500'
              : 'text-neutral-600 dark:text-neutral-400'
          }`}
        >
          <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Duration */}
        <span className="text-sm text-neutral-600 dark:text-neutral-400">
          {formatDuration(track.duration)}
        </span>

        {/* More */}
        <button className="text-neutral-600 dark:text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreVertical size={20} />
        </button>

      </div>
    </div>
  );
}