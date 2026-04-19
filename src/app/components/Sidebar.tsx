import { Home, Search, Library, User, Plus, Heart } from 'lucide-react';
import { Link, useLocation } from "react-router-dom";

export function Sidebar() {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/library', icon: Library, label: 'Your Library' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-black text-white h-screen fixed left-0 top-0 p-6">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          <span className="text-violet-500">AKY</span>Stream
        </h1>
      </div>

      {/* Main Navigation */}
      <nav className="space-y-2 mb-8">
        {navItems.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path;
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Library Section */}
      <div className="space-y-2 mb-4">
        <Link
          to="/library"
          className="flex items-center gap-4 px-4 py-3 rounded-lg text-neutral-400 hover:text-white transition-colors"
        >
          <Plus size={24} />
          <span className="font-medium">Create Playlist</span>
        </Link>
        <Link
          to="/library"
          className="flex items-center gap-4 px-4 py-3 rounded-lg text-neutral-400 hover:text-white transition-colors"
        >
          <Heart size={24} />
          <span className="font-medium">Liked Songs</span>
        </Link>
      </div>

      {/* Divider */}
      <div className="border-t border-neutral-800 my-4" />

      {/* Playlists Preview */}
      <div className="flex-1 overflow-y-auto space-y-2">
        <div className="px-4 py-2 text-sm text-neutral-400 hover:text-white cursor-pointer transition-colors">
          My Playlist #1
        </div>
        <div className="px-4 py-2 text-sm text-neutral-400 hover:text-white cursor-pointer transition-colors">
          Discover Weekly
        </div>
        <div className="px-4 py-2 text-sm text-neutral-400 hover:text-white cursor-pointer transition-colors">
          Release Radar
        </div>
        <div className="px-4 py-2 text-sm text-neutral-400 hover:text-white cursor-pointer transition-colors">
          Liked from Radio
        </div>
      </div>

      {/* Profile at Bottom */}
      <Link
        to="/profile"
        className={`flex items-center gap-4 px-4 py-3 rounded-lg mt-4 transition-colors ${
          location.pathname === '/profile'
            ? 'bg-neutral-800 text-white'
            : 'text-neutral-400 hover:text-white'
        }`}
      >
        <User size={24} />
        <span className="font-medium">Profile</span>
      </Link>
    </aside>
  );
}
