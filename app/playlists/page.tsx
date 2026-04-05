'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { usePlaylists } from '@/lib/hooks/use-songs';
import { Plus } from 'lucide-react';

export default function PlaylistsPage() {
  const { playlists, isLoading, mutate } = usePlaylists();
  const [selectedPlaylist, setSelectedPlaylist] = useState<any | null>(null);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  // Set first playlist on load
  if (playlists.length > 0 && !selectedPlaylist) {
    setSelectedPlaylist(playlists[0]);
  }

  const handleCreatePlaylist = async () => {
    if (!newPlaylistName.trim()) return;

    setIsCreating(true);
    try {
      const res = await fetch('/api/playlists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newPlaylistName,
          description: 'My new playlist',
          is_public: true,
        }),
      });

      if (res.ok) {
        setNewPlaylistName('');
        await mutate();
      }
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="ml-64 flex-1">
        <div className="p-6">
          <h1 className="text-3xl font-bold text-foreground mb-8">My Playlists</h1>

          {/* Create Playlist Section */}
          <div className="bg-card rounded-lg p-6 mb-8 border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Create New Playlist</h2>
            <div className="flex gap-2">
              <Input
                placeholder="Playlist name..."
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleCreatePlaylist();
                  }
                }}
                disabled={isCreating}
              />
              <Button
                onClick={handleCreatePlaylist}
                disabled={isCreating || !newPlaylistName.trim()}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isCreating ? <Spinner /> : <Plus className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Playlists Grid */}
          {isLoading ? (
            <div className="flex justify-center items-center h-40">
              <Spinner />
            </div>
          ) : playlists.length === 0 ? (
            <div className="text-center py-12 bg-card rounded-lg border border-border">
              <p className="text-muted-foreground mb-4">No playlists yet</p>
              <p className="text-sm text-muted-foreground">Create your first playlist to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {playlists.map((playlist: any) => (
                <div
                  key={playlist.id}
                  className="bg-card rounded-lg p-4 border border-border hover:border-purple-500 cursor-pointer transition"
                  onClick={() => setSelectedPlaylist(playlist)}
                >
                  <div className="aspect-square bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {playlist.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground truncate">{playlist.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {playlist.playlist_songs?.length || 0} songs
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {playlist.is_public ? 'Public' : 'Private'}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Playlist Details Modal */}
          {selectedPlaylist && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-card rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto border border-border">
                <div className="sticky top-0 bg-card p-6 border-b border-border flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-foreground">{selectedPlaylist.name}</h2>
                  <Button
                    variant="ghost"
                    onClick={() => setSelectedPlaylist(null)}
                  >
                    ✕
                  </Button>
                </div>

                <div className="p-6 space-y-2">
                  {selectedPlaylist.playlist_songs?.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">No songs in this playlist</p>
                  ) : (
                    selectedPlaylist.playlist_songs?.map((item: any) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{item.song.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.song.artist.name}
                          </p>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {Math.floor(item.song.duration / 60)}:{String(item.song.duration % 60).padStart(2, '0')}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
