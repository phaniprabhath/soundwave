'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { MusicPlayer } from '@/components/music-player';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Trash2, Upload, Users, Music } from 'lucide-react';
import { mockSongs, mockUsers } from '@/lib/db';

export default function AdminPanel() {
  const [songs, setSongs] = useState<any[]>(mockSongs);
  const [users, setUsers] = useState<any[]>(mockUsers);
  const [newSong, setNewSong] = useState({
    title: '',
    artist: '',
    genre: '',
    mood: 'Happy',
    duration: 0,
  });

  const handleAddSong = () => {
    if (newSong.title && newSong.artist && newSong.genre) {
      const song = {
        id: Date.now().toString(),
        ...newSong,
        audioUrl: `/audio/${newSong.title.toLowerCase().replace(/ /g, '-')}.mp3`,
        coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
        lyrics: '[00:00] Verse 1...',
        createdAt: new Date(),
      };
      setSongs([...songs, song]);
      setNewSong({
        title: '',
        artist: '',
        genre: '',
        mood: 'Happy',
        duration: 0,
      });
    }
  };

  const handleDeleteSong = (songId: string) => {
    setSongs(songs.filter(s => s.id !== songId));
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Sidebar />

      <main className="ml-64 mr-0 flex-1 overflow-y-auto pb-32">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-b from-purple-950/50 to-black/50 backdrop-blur border-b border-purple-800 p-6 z-30">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Manage songs, users, and platform statistics</p>
        </div>

        <div className="p-6">
          <Tabs defaultValue="songs" className="w-full">
            <TabsList className="bg-card border-purple-800">
              <TabsTrigger value="songs" className="data-[state=active]:bg-purple-600">
                <Music className="h-4 w-4 mr-2" />
                Songs Management
              </TabsTrigger>
              <TabsTrigger value="users" className="data-[state=active]:bg-purple-600">
                <Users className="h-4 w-4 mr-2" />
                Users Management
              </TabsTrigger>
              <TabsTrigger value="stats" className="data-[state=active]:bg-purple-600">
                <Music className="h-4 w-4 mr-2" />
                Platform Stats
              </TabsTrigger>
            </TabsList>

            {/* Songs Management Tab */}
            <TabsContent value="songs" className="space-y-6">
              <Card className="bg-card border-purple-800 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Upload New Song</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-medium text-white mb-2 block">Song Title</label>
                    <Input
                      placeholder="Enter song title"
                      value={newSong.title}
                      onChange={(e) => setNewSong({ ...newSong, title: e.target.value })}
                      className="bg-primary/20 border-purple-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white mb-2 block">Artist Name</label>
                    <Input
                      placeholder="Enter artist name"
                      value={newSong.artist}
                      onChange={(e) => setNewSong({ ...newSong, artist: e.target.value })}
                      className="bg-primary/20 border-purple-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white mb-2 block">Genre</label>
                    <Input
                      placeholder="Enter genre"
                      value={newSong.genre}
                      onChange={(e) => setNewSong({ ...newSong, genre: e.target.value })}
                      className="bg-primary/20 border-purple-700 text-white"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white mb-2 block">Mood</label>
                    <Select value={newSong.mood} onValueChange={(value: string) => setNewSong({ ...newSong, mood: value })}>
                      <SelectTrigger className="bg-primary/20 border-purple-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-purple-900 border-purple-700">
                        {['Happy', 'Sad', 'Focus', 'Party', 'Romantic'].map(mood => (
                          <SelectItem key={mood} value={mood} className="text-white">
                            {mood}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-white mb-2 block">Duration (seconds)</label>
                    <Input
                      type="number"
                      placeholder="Enter duration"
                      value={newSong.duration}
                      onChange={(e) => setNewSong({ ...newSong, duration: parseInt(e.target.value) || 0 })}
                      className="bg-primary/20 border-purple-700 text-white"
                    />
                  </div>
                  <Button
                    onClick={handleAddSong}
                    className="bg-purple-600 hover:bg-purple-700 mt-auto"
                  >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Song
                  </Button>
                </div>
              </Card>

              {/* Songs List */}
              <Card className="bg-card border-purple-800 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">All Songs ({songs.length})</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-purple-800">
                      <tr>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Title</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Artist</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Genre</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Mood</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Duration</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-800">
                      {songs.map(song => (
                        <tr key={song.id} className="hover:bg-purple-900/20 transition-colors">
                          <td className="py-3 px-4 text-white font-medium">{song.title}</td>
                          <td className="py-3 px-4 text-muted-foreground">{song.artist}</td>
                          <td className="py-3 px-4 text-muted-foreground">{song.genre}</td>
                          <td className="py-3 px-4">
                            <span className="inline-block bg-purple-600/30 text-purple-300 px-2 py-1 rounded text-xs capitalize">
                              {song.mood}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-muted-foreground">
                            {Math.floor(song.duration / 60)}:{String(song.duration % 60).padStart(2, '0')}
                          </td>
                          <td className="py-3 px-4">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteSong(song.id)}
                              className="h-6 w-6 p-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            {/* Users Management Tab */}
            <TabsContent value="users" className="space-y-6">
              <Card className="bg-card border-purple-800 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">All Users ({users.length})</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b border-purple-800">
                      <tr>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Name</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Email</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Joined</th>
                        <th className="text-left py-3 px-4 text-muted-foreground font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-purple-800">
                      {users.map(user => (
                        <tr key={user.id} className="hover:bg-purple-900/20 transition-colors">
                          <td className="py-3 px-4 text-white font-medium">{user.name}</td>
                          <td className="py-3 px-4 text-muted-foreground">{user.email}</td>
                          <td className="py-3 px-4 text-muted-foreground text-xs">
                            {user.createdAt.toLocaleDateString()}
                          </td>
                          <td className="py-3 px-4">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteUser(user.id)}
                              className="h-6 w-6 p-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            {/* Platform Stats Tab */}
            <TabsContent value="stats" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard label="Total Songs" value={songs.length} />
                <StatCard label="Total Users" value={users.length} />
                <StatCard label="Total Playlists" value={12} />
                <StatCard label="Listening Rooms" value={5} />
              </div>

              <Card className="bg-card border-purple-800 p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Platform Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Active Users</p>
                    <p className="text-3xl font-bold text-white">{users.length}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Available Songs</p>
                    <p className="text-3xl font-bold text-white">{songs.length}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Average Genre</p>
                    <p className="text-3xl font-bold text-white">Electronic</p>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <MusicPlayer song={null} />
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Card className="bg-gradient-to-br from-purple-900/30 to-black border-purple-800 p-6">
      <p className="text-muted-foreground text-sm mb-2">{label}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </Card>
  );
}
