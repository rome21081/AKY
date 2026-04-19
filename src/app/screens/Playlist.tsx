import { useParams } from 'react-router-dom';
import { Header } from '../components/Header';
import { mockPlaylists, formatDuration } from '../data/mockData';
import { Play, Shuffle, MoreVertical } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { motion } from 'motion/react';

export function Playlist() {
  const { id } = useParams<{ id: string }>();
  const { playTrack, setQueue } = usePlayer();

  const playlist = mockPlaylists.find(p => p.id === id);

  if (!playlist) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-black flex items-center justify-center">
        <p className="text-neutral-500 dark:text-neutral-400">Playlist not found</p>
      </div>
    );
  }

  const handlePlayAll = () => {
    setQueue(playlist.tracks);
    playTrack(playlist.tracks[0]);
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-black pb-20">
      <Header showBackButton />

      {/* Playlist Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="relative min-h-80 lg:h-96 bg-gradient-to-b from-violet-600/20 to-transparent">
          <div className="absolute inset-0 flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-6 p-6 lg:p-12">
            <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-lg overflow-hidden shadow-2xl flex-shrink-0">
              <img
                src={playlist.coverUrl}
                alt={playlist.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center lg:text-left">
              <h1 className="text-2xl lg:text-5xl text-neutral-900 dark:text-white mb-2 lg:mb-4">
                {playlist.name}
              </h1>
              <p className="text-sm lg:text-base text-neutral-600 dark:text-neutral-400 max-w-xl">
                {playlist.description}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-500 mt-2">
                {playlist.tracks.length} songs
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4 px-6 lg:px-12 py-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handlePlayAll}
            className="flex-1 lg:flex-initial lg:px-8 bg-violet-600 hover:bg-violet-700 text-white rounded-full py-3 flex items-center justify-center gap-2 transition-colors"
          >
            <Play size={20} fill="white" />
            <span>Play All</span>
          </motion.button>

          <button className="p-3 bg-neutral-200 dark:bg-neutral-800 rounded-full hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors">
            <Shuffle size={20} className="text-neutral-900 dark:text-white" />
          </button>

          <button className="p-3 bg-neutral-200 dark:bg-neutral-800 rounded-full hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors">
            <MoreVertical size={20} className="text-neutral-900 dark:text-white" />
          </button>
        </div>

        {/* Track List */}
        <div className="px-4 lg:px-12 pb-6">
          {playlist.tracks.length === 0 ? (
            <div className="text-center py-16 text-neutral-500 dark:text-neutral-400">
              No songs available for this playlist.
            </div>
          ) : (
            <div className="space-y-2">
              {playlist.tracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <div className="w-8 text-center text-neutral-500 dark:text-neutral-400">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-neutral-900 dark:text-white truncate">
                      {track.title}
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate">
                      {track.artist}
                    </p>
                  </div>
                  <span className="text-sm text-neutral-600 dark:text-neutral-400">
                    {formatDuration(track.duration)}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}