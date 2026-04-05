'use client';

import { useState, useEffect } from 'react';
import { Sidebar } from '@/components/sidebar';
import { MusicPlayer } from '@/components/music-player';
import { SongCard } from '@/components/song-card';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { useSongs } from '@/lib/hooks/use-songs';

export default function Home() {
  const [currentSong, setCurrentSong] = useState<any | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [languages, setLanguages] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loadingLanguages, setLoadingLanguages] = useState(true);

  const { songs, isLoading } = useSongs(selectedMood, selectedLanguage);

  // Fetch languages on mount
  useEffect(() => {
    fetch('/api/languages')
      .then(res => res.json())
      .then(data => {
        // Ensure data is an array
        if (Array.isArray(data)) {
          setLanguages(data);
        } else {
          setLanguages([]);
        }
        setLoadingLanguages(false);
      })
      .catch(() => {
        setLanguages([]);
        setLoadingLanguages(false);
      });
  }, []);
  
  const moods = ['Happy', 'Sad', 'Focus', 'Party', 'Romantic'];

  // Set first song when songs load
  if (songs.length > 0 && !currentSong) {
    setCurrentSong(songs[0]);
  }

  const handlePlaySong = (song: any) => {
    setCurrentSong(song);
    const index = songs.findIndex(s => s.id === song.id);
    setCurrentIndex(index);
  };

  const handleNextSong = () => {
    if (songs.length === 0) return;
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentIndex(nextIndex);
    setCurrentSong(songs[nextIndex]);
  };

  const handlePreviousSong = () => {
    if (songs.length === 0) return;
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentSong(songs[prevIndex]);
  };

  const toggleFavorite = (songId: number) => {
    setFavorites(prev => 
      prev.includes(String(songId))
        ? prev.filter(id => id !== String(songId))
        : [...prev, String(songId)]
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex flex-1">
        <Sidebar />
        <main className="ml-64 mr-0 flex-1 flex flex-col">
          <div className="p-6 space-y-6">
            {/* Language Filters */}
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">Browse by Language</h2>
              {loadingLanguages ? (
                <Spinner />
              ) : (
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={selectedLanguage === null ? 'default' : 'outline'}
                    onClick={() => setSelectedLanguage(null)}
                    className="text-sm"
                  >
                    All Languages
                  </Button>
                  {languages.map(lang => (
                    <Button
                      key={lang.code}
                      variant={selectedLanguage === lang.code ? 'default' : 'outline'}
                      onClick={() => setSelectedLanguage(lang.code)}
                      className="text-sm"
                    >
                      {lang.name}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {/* Mood Filters */}
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">Browse by Mood</h2>
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant={selectedMood === null ? 'default' : 'outline'}
                  onClick={() => setSelectedMood(null)}
                  className="text-sm"
                >
                  All Moods
                </Button>
                {moods.map(mood => (
                  <Button
                    key={mood}
                    variant={selectedMood === mood ? 'default' : 'outline'}
                    onClick={() => setSelectedMood(mood)}
                    className="text-sm"
                  >
                    {mood}
                  </Button>
                ))}
              </div>
            </div>

            {/* Songs Grid */}
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">
                {selectedLanguage && selectedMood
                  ? `${selectedMood} - ${languages.find(l => l.code === selectedLanguage)?.name || 'Songs'}`
                  : selectedLanguage
                  ? `${languages.find(l => l.code === selectedLanguage)?.name || 'Songs'}`
                  : selectedMood
                  ? `${selectedMood} Songs`
                  : 'Trending Songs'}
              </h2>
              {isLoading ? (
                <div className="flex justify-center items-center h-40">
                  <Spinner />
                </div>
              ) : songs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No songs found</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {songs.map((song: any) => (
                    <SongCard
                      key={song.id}
                      song={song}
                      isPlaying={currentSong?.id === song.id}
                      isFavorite={favorites.includes(String(song.id))}
                      onPlay={() => handlePlaySong(song)}
                      onFavorite={() => toggleFavorite(song.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Music Player */}
      {currentSong && (
        <MusicPlayer
          song={currentSong}
          isPlaying={true}
          onNext={handleNextSong}
          onPrevious={handlePreviousSong}
          isFavorite={favorites.includes(String(currentSong.id))}
          onFavorite={() => toggleFavorite(currentSong.id)}
        />
      )}
    </div>
  );
}
