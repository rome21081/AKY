import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Heart,
  Shuffle,
  SkipBack,
  Play,
  Pause,
  SkipForward,
  Repeat,
  MoreHorizontal,
  Music,
  FileText,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";
import { formatDuration } from "../data/mockData";
import { motion } from "motion/react";

type Tab = "player" | "lyrics" | "chords";

export function NowPlaying() {
  const navigate = useNavigate();
  const {
    currentTrack,
    isPlaying,
    currentTime,
    isShuffle,
    isRepeat,
    togglePlay,
    nextTrack,
    previousTrack,
    toggleShuffle,
    toggleRepeat,
    setCurrentTime,
  } = usePlayer();

  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("player");

  useEffect(() => {
    if (!isPlaying || !currentTrack) return;

    const interval = setInterval(() => {
      setCurrentTime(currentTime + 1);
      if (currentTime + 1 >= currentTrack.duration) {
        nextTrack();
        setCurrentTime(0);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, nextTrack, setCurrentTime]);

  if (!currentTrack) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-black flex items-center justify-center">
        <p className="text-neutral-500 dark:text-neutral-400">
          No track playing
        </p>
      </div>
    );
  }

  const progress = (currentTime / currentTrack.duration) * 100;

  // Extract dominant color effect (simplified)
  const gradientColors = [
    "from-violet-600/30",
    "from-pink-600/30",
    "from-blue-600/30",
  ];
  const randomGradient =
    gradientColors[Math.floor(Math.random() * gradientColors.length)];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-b from-neutral-900 to-black text-white flex"
    >
      {/* Animated Background */}
      <div
        className={`fixed inset-0 bg-gradient-to-b ${randomGradient} to-transparent opacity-50 blur-3xl`}
      />

      {/* Desktop Layout */}
      <div className="relative w-full max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:gap-8 px-6 py-8">
        {/* Left Side - Album Art (Desktop) / Full Player (Mobile) */}
        <div className="lg:w-1/2 lg:sticky lg:top-8 lg:self-start">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button onClick={() => navigate(-1)} className="p-2">
              <ChevronDown size={28} />
            </button>
            <div className="text-center flex-1 lg:hidden">
              <p className="text-sm text-neutral-300">Playing from</p>
              <p className="text-sm">Daily Mix</p>
            </div>
            <button className="p-2">
              <MoreHorizontal size={24} />
            </button>
          </div>

          {/* Album Cover */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center mb-8"
          >
            <div className="w-full max-w-sm lg:max-w-md aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.album}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Track Info */}
          <div className="space-y-4 mb-6 lg:mb-0">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h1 className="text-3xl lg:text-4xl truncate mb-2">
                  {currentTrack.title}
                </h1>
                <p className="text-lg text-neutral-300 truncate">
                  {currentTrack.artist}
                </p>
              </div>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-2 mt-1"
              >
                <Heart
                  size={28}
                  fill={isFavorite ? "currentColor" : "none"}
                  className={isFavorite ? "text-violet-500" : ""}
                />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="h-1 bg-neutral-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-neutral-400">
                <span>{formatDuration(currentTime)}</span>
                <span>{formatDuration(currentTrack.duration)}</span>
              </div>
            </div>
          </div>

          {/* Controls - Mobile */}
          <div className="space-y-4 pb-8 lg:hidden">
            <div className="flex items-center justify-center gap-8">
              <button
                onClick={toggleShuffle}
                className={`p-2 ${
                  isShuffle ? "text-violet-500" : "text-neutral-400"
                }`}
              >
                <Shuffle size={24} />
              </button>

              <button onClick={previousTrack} className="p-2">
                <SkipBack size={32} fill="white" />
              </button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
                className="bg-white text-black rounded-full p-4"
              >
                {isPlaying ? (
                  <Pause size={32} fill="black" />
                ) : (
                  <Play size={32} fill="black" />
                )}
              </motion.button>

              <button onClick={nextTrack} className="p-2">
                <SkipForward size={32} fill="white" />
              </button>

              <button
                onClick={toggleRepeat}
                className={`p-2 ${
                  isRepeat ? "text-violet-500" : "text-neutral-400"
                }`}
              >
                <Repeat size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Tabs & Controls (Desktop) */}
        <div className="lg:w-1/2 flex flex-col">
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-6 border-b border-neutral-800">
            <button
              onClick={() => setActiveTab("player")}
              className={`px-4 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                activeTab === "player"
                  ? "border-violet-500 text-white"
                  : "border-transparent text-neutral-400"
              }`}
            >
              <Music size={20} />
              <span>Player</span>
            </button>
            {currentTrack.lyrics && (
              <button
                onClick={() => setActiveTab("lyrics")}
                className={`px-4 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                  activeTab === "lyrics"
                    ? "border-violet-500 text-white"
                    : "border-transparent text-neutral-400"
                }`}
              >
                <FileText size={20} />
                <span>Lyrics</span>
              </button>
            )}
            {currentTrack.chords && (
              <button
                onClick={() => setActiveTab("chords")}
                className={`px-4 py-3 flex items-center gap-2 border-b-2 transition-colors ${
                  activeTab === "chords"
                    ? "border-violet-500 text-white"
                    : "border-transparent text-neutral-400"
                }`}
              >
                <Music size={20} />
                <span>Chords</span>
              </button>
            )}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto mb-6">
            {activeTab === "player" && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="hidden lg:block">
                  <h3 className="text-xl mb-4">Now Playing</h3>
                  <div className="space-y-4 p-6 bg-neutral-900/50 rounded-xl">
                    <div>
                      <p className="text-sm text-neutral-400">Album</p>
                      <p className="text-white">{currentTrack.album}</p>
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400">Artist</p>
                      <p className="text-white">{currentTrack.artist}</p>
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400">Duration</p>
                      <p className="text-white">
                        {formatDuration(currentTrack.duration)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-neutral-400">Youtube</p>
                      <a
                        href={currentTrack.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline break-all"
                      >
                        {currentTrack.youtube}
                      </a>
                    </div>

                    <div>
                      <p className="text-sm text-neutral-400">Spotify</p>
                      <a
                        href={currentTrack.spotify}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-400 hover:underline break-all"
                      >
                        {currentTrack.spotify}
                      </a>
                    </div>
                    {currentTrack.credits && (
                      <div>
                        <p className="text-sm text-neutral-400">Credits</p>
                        <div className="text-white whitespace-pre-wrap">
                          {currentTrack.credits}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "lyrics" && currentTrack.lyrics && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="text-xl mb-4">Lyrics</h3>
                <div className="whitespace-pre-wrap text-neutral-300 leading-relaxed">
                  {currentTrack.lyrics}
                </div>
              </motion.div>
            )}

            {activeTab === "chords" && currentTrack.chords && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="text-xl mb-4">Chords</h3>
                
                <div className="whitespace-pre font-mono text-sm text-violet-300 leading-relaxed bg-neutral-900/50 p-6 rounded-xl overflow-x-auto">
                  {currentTrack.chords}
                </div>
              </motion.div>
            )}
          </div>

          {/* Controls - Desktop */}
          <div className="hidden lg:block space-y-4 pb-8">
            <div className="flex items-center justify-center gap-8">
              <button
                onClick={toggleShuffle}
                className={`p-2 ${
                  isShuffle ? "text-violet-500" : "text-neutral-400"
                }`}
              >
                <Shuffle size={24} />
              </button>

              <button onClick={previousTrack} className="p-2">
                <SkipBack size={32} fill="white" />
              </button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
                className="bg-white text-black rounded-full p-4"
              >
                {isPlaying ? (
                  <Pause size={32} fill="black" />
                ) : (
                  <Play size={32} fill="black" />
                )}
              </motion.button>

              <button onClick={nextTrack} className="p-2">
                <SkipForward size={32} fill="white" />
              </button>

              <button
                onClick={toggleRepeat}
                className={`p-2 ${
                  isRepeat ? "text-violet-500" : "text-neutral-400"
                }`}
              >
                <Repeat size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
