import { Header } from '../components/Header';
import { PlaylistCard } from '../components/PlaylistCard';
import { TrackItem } from '../components/TrackItem';
import { mockPlaylists, mockTracks } from '../data/mockData';
import { motion } from 'motion/react';

export function Home() {
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  const recentlyPlayed = mockTracks.slice(0, 3);
  const curatedPlaylists = mockPlaylists.slice(0, 6);
  const trendingSongs = mockTracks.slice(3, 8);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-black pb-20">
      <Header />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-8">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl lg:text-4xl text-neutral-900 dark:text-white mb-1">
            {greeting}
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            What would you like to listen to?
          </p>
        </motion.div>

        {/* Recently Played */}
        <section>
          <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
            Recently Played
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
            {recentlyPlayed.map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <TrackItem track={track} />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Curated Playlists */}
        <section>
          <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
            Made for You
          </h3>
          <div className="overflow-x-auto -mx-4 px-4 lg:overflow-visible lg:mx-0 lg:px-0">
            <div className="flex lg:grid lg:grid-cols-3 xl:grid-cols-6 gap-4 pb-2">
              {curatedPlaylists.map(playlist => (
                <div key={playlist.id} className="w-36 lg:w-auto flex-shrink-0">
                  <PlaylistCard playlist={playlist} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending */}
        <section>
          <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
            Trending Now
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
            {trendingSongs.map(track => (
              <TrackItem key={track.id} track={track} />
            ))}
          </div>
        </section>

        {/* More Playlists */}
        <section>
          <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
            Popular Playlists
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {mockPlaylists.slice(0, 4).map(playlist => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}