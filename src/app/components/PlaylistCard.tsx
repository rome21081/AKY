import { Link, useLocation } from "react-router-dom";
import { Playlist } from '../data/mockData';

interface PlaylistCardProps {
  playlist: Playlist;
}

export function PlaylistCard({ playlist }: PlaylistCardProps) {
  return (
    <Link
      to={`/playlist/${playlist.id}`}
      className="block group"
    >
      <div className="relative aspect-square rounded-lg overflow-hidden mb-3 shadow-md">
        <img
          src={playlist.coverUrl}
          alt={playlist.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <h3 className="text-neutral-900 dark:text-white truncate mb-1">
        {playlist.name}
      </h3>
      <p className="text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2">
        {playlist.description}
      </p>
    </Link>
  );
}
