import { Header } from '../components/Header';
import { PlaylistCard } from '../components/PlaylistCard';
import { TrackItem } from '../components/TrackItem';
import { mockPlaylists, mockTracks } from '../data/mockData';
import { Music, ListMusic, Clock } from 'lucide-react';
import { useState } from 'react';

export function Library() {
  const [activeTab, setActiveTab] = useState<'playlists' | 'songs' | 'recent'>('playlists');

  const tabs = [
    { id: 'playlists' as const, label: 'Playlists', icon: ListMusic },
    { id: 'songs' as const, label: 'Songs', icon: Music },
    { id: 'recent' as const, label: 'Recent', icon: Clock },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-black pb-20">
      <Header title="Your Library" />

      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex gap-2 px-4 lg:px-8 py-4 border-b border-neutral-200 dark:border-neutral-800">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  activeTab === tab.id
                    ? 'bg-violet-600 text-white'
                    : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="px-4 lg:px-8 py-6">
          {activeTab === 'playlists' && (
            <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {mockPlaylists.map(playlist => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
            </div>
          )}

          {activeTab === 'songs' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
              {mockTracks.map(track => (
                <TrackItem key={track.id} track={track} />
              ))}
            </div>
          )}

          {activeTab === 'recent' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2">
              {mockTracks.slice(0, 5).map(track => (
                <TrackItem key={track.id} track={track} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}