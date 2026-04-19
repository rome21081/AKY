import { useState } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import { Header } from '../components/Header';
import { TrackItem } from '../components/TrackItem';
import { mockTracks, mockPlaylists, mockArtists } from '../data/mockData';

export function Search() {
  const [searchQuery, setSearchQuery] = useState('');

  const genres = [
    { name: 'Pop', color: 'bg-pink-500', image: mockPlaylists[0].coverUrl },
    { name: 'Rock', color: 'bg-red-500', image: mockPlaylists[4].coverUrl },
    { name: 'Hip Hop', color: 'bg-purple-500', image: mockTracks[5].coverUrl },
    { name: 'Electronic', color: 'bg-blue-500', image: mockPlaylists[5].coverUrl },
    { name: 'Jazz', color: 'bg-amber-500', image: mockPlaylists[3].coverUrl },
    { name: 'Classical', color: 'bg-emerald-500', image: mockTracks[6].coverUrl },
  ];

  const filteredTracks = searchQuery
    ? mockTracks.filter(
        track =>
          track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          track.artist.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-black pb-20">
      <Header title="Search" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Search Bar */}
        <div className="relative max-w-2xl">
          <SearchIcon
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            placeholder="Artists, songs, or playlists"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
        </div>

        {/* Search Results */}
        {searchQuery && (
          <section>
            <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
              Results
            </h3>
            {filteredTracks.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
                {filteredTracks.map(track => (
                  <TrackItem key={track.id} track={track} />
                ))}
              </div>
            ) : (
              <p className="text-center text-neutral-500 dark:text-neutral-400 py-8">
                No results found for "{searchQuery}"
              </p>
            )}
          </section>
        )}

        {/* Browse Categories */}
        {!searchQuery && (
          <>
            <section>
              <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
                Browse All
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-4">
                {genres.map(genre => (
                  <div
                    key={genre.name}
                    className={`relative h-24 lg:h-32 rounded-lg overflow-hidden cursor-pointer group ${genre.color}`}
                  >
                    <div className="absolute inset-0 p-4">
                      <h4 className="text-white text-lg lg:text-xl">
                        {genre.name}
                      </h4>
                    </div>
                    <img
                      src={genre.image}
                      alt={genre.name}
                      className="absolute bottom-0 right-0 w-20 h-20 lg:w-24 lg:h-24 object-cover transform rotate-25 translate-x-2 translate-y-2 rounded-md shadow-lg group-hover:scale-110 transition-transform"
                    />
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl lg:text-2xl text-neutral-900 dark:text-white mb-4">
                Popular Artists
              </h3>
              <div className="overflow-x-auto -mx-4 px-4 lg:overflow-visible lg:mx-0 lg:px-0">
                <div className="flex lg:grid lg:grid-cols-4 xl:grid-cols-6 gap-4 pb-2">
                  {mockArtists.map(artist => (
                    <div key={artist.id} className="flex-shrink-0 lg:flex-shrink text-center w-32 lg:w-auto">
                      <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden mb-2 shadow-md mx-auto">
                        <img
                          src={artist.imageUrl}
                          alt={artist.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="text-neutral-900 dark:text-white truncate">
                        {artist.name}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {artist.genre}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}