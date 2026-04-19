import { Header } from '../components/Header';
import { Settings, Share2, Bell, HelpCircle, LogOut } from 'lucide-react';

export function Profile() {
  const menuItems = [
    { icon: Settings, label: 'Settings', action: () => {} },
    { icon: Bell, label: 'Notifications', action: () => {} },
    { icon: Share2, label: 'Share Profile', action: () => {} },
    { icon: HelpCircle, label: 'Help & Support', action: () => {} },
    { icon: LogOut, label: 'Log Out', action: () => {}, danger: true },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-black pb-20">
      <Header title="Profile" />

      <div className="max-w-4xl mx-auto px-4 lg:px-8 py-6 space-y-6">
        {/* Profile Info */}
        <div className="text-center space-y-4">
          <div className="w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-violet-600 to-pink-600 mx-auto flex items-center justify-center text-white text-3xl lg:text-4xl">
            MU
          </div>
          <div>
            <h2 className="text-2xl lg:text-3xl text-neutral-900 dark:text-white">
              Music User
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400">
              music.user@example.com
            </p>
          </div>

          {/* Stats */}
          <div className="flex justify-center gap-8 lg:gap-12 pt-4">
            <div className="text-center">
              <div className="text-2xl lg:text-3xl text-neutral-900 dark:text-white">
                127
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Playlists
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl text-neutral-900 dark:text-white">
                1.2K
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Liked Songs
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl lg:text-3xl text-neutral-900 dark:text-white">
                89
              </div>
              <div className="text-sm text-neutral-600 dark:text-neutral-400">
                Following
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white dark:bg-neutral-900 rounded-lg overflow-hidden shadow-sm max-w-2xl mx-auto">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={item.action}
                className={`w-full flex items-center gap-4 p-4 transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800 ${
                  index !== menuItems.length - 1
                    ? 'border-b border-neutral-200 dark:border-neutral-800'
                    : ''
                } ${item.danger ? 'text-red-600' : 'text-neutral-900 dark:text-white'}`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Account Info */}
        <div className="text-center text-sm text-neutral-500 dark:text-neutral-400 space-y-1">
          <p>Premium Member</p>
          <p>Member since April 2024</p>
        </div>
      </div>
    </div>
  );
}