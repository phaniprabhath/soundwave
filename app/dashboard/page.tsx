'use client';

import { Sidebar } from '@/components/sidebar';
import { MusicPlayer } from '@/components/music-player';
import { Card } from '@/components/ui/card';
import { Music, Clock, Users, ListMusic } from 'lucide-react';
import { mockSongs } from '@/lib/db';
import { useState } from 'react';

export default function DashboardPage() {
  const [currentSong] = useState<any | null>(mockSongs[0]);

  // Mock statistics
  const stats = {
    totalSongsPlayed: 428,
    listeningHours: 156,
    playlistsCreated: 12,
    mostPlayedArtist: 'Luna Wave',
    mostPlayedSong: 'Midnight Dreams',
    totalMinutesListened: 9360,
  };

  const topArtists = [
    { name: 'Luna Wave', plays: 85 },
    { name: 'Solar Kings', plays: 62 },
    { name: 'Cloud Nine', plays: 48 },
    { name: 'Beat Droppers', plays: 41 },
    { name: 'Romantic Hearts', plays: 35 },
  ];

  const topGenres = [
    { genre: 'Electronic', percentage: 32 },
    { genre: 'Pop', percentage: 28 },
    { genre: 'Blues', percentage: 18 },
    { genre: 'EDM', percentage: 15 },
    { genre: 'Pop Ballad', percentage: 7 },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Sidebar />

      <main className="ml-64 mr-0 flex-1 overflow-y-auto pb-32">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-b from-purple-950/50 to-black/50 backdrop-blur border-b border-purple-800 p-6 z-30">
          <h1 className="text-4xl font-bold text-white mb-2">Your Music Dashboard</h1>
          <p className="text-muted-foreground">Track your listening habits and discover insights</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Songs Played"
              value={stats.totalSongsPlayed}
              icon={<Music className="h-5 w-5 text-purple-400" />}
            />
            <StatCard
              label="Listening Hours"
              value={stats.listeningHours}
              icon={<Clock className="h-5 w-5 text-purple-400" />}
            />
            <StatCard
              label="Playlists Created"
              value={stats.playlistsCreated}
              icon={<ListMusic className="h-5 w-5 text-purple-400" />}
            />
            <StatCard
              label="Minutes Listened"
              value={stats.totalMinutesListened}
              icon={<Users className="h-5 w-5 text-purple-400" />}
            />
          </div>

          {/* Favorites Section */}
          <Card className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-800 p-6">
            <h2 className="text-2xl font-bold text-white mb-4">Your Favorites</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Most Played Artist</p>
                <p className="text-2xl font-bold text-white">{stats.mostPlayedArtist}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-2">Most Played Song</p>
                <p className="text-2xl font-bold text-white">{stats.mostPlayedSong}</p>
              </div>
            </div>
          </Card>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Artists */}
            <Card className="bg-card border-purple-800 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Top Artists</h3>
              <div className="space-y-3">
                {topArtists.map((artist, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <p className="text-sm font-medium text-white">{artist.name}</p>
                        <p className="text-xs text-muted-foreground">{artist.plays} plays</p>
                      </div>
                      <div className="w-full bg-purple-900/30 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                          style={{ width: `${(artist.plays / 85) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Genre Distribution */}
            <Card className="bg-card border-purple-800 p-6">
              <h3 className="text-xl font-bold text-white mb-4">Genre Distribution</h3>
              <div className="space-y-3">
                {topGenres.map((genre, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <p className="text-sm font-medium text-white">{genre.genre}</p>
                        <p className="text-xs text-muted-foreground">{genre.percentage}%</p>
                      </div>
                      <div className="w-full bg-purple-900/30 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full"
                          style={{ width: `${genre.percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Activity Timeline */}
          <Card className="bg-card border-purple-800 p-6">
            <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: 'Played', item: 'Midnight Dreams by Luna Wave', time: '2 hours ago' },
                { action: 'Added to playlist', item: 'Love at First Sight', time: '5 hours ago' },
                { action: 'Created playlist', item: 'Chill Vibes', time: '1 day ago' },
                { action: 'Joined listening room', item: 'Room 001', time: '2 days ago' },
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-purple-800 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-white">
                      <span className="font-semibold">{activity.action}</span>: {activity.item}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Goal Setting */}
          <Card className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-purple-700 p-6">
            <h3 className="text-xl font-bold text-white mb-4">Monthly Goals</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-muted-foreground text-sm mb-2">Listening Goal</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-white">156/200</p>
                  <p className="text-muted-foreground text-sm">hours</p>
                </div>
                <div className="w-full bg-purple-900/30 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-2">New Artists Goal</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-white">8/10</p>
                  <p className="text-muted-foreground text-sm">artists</p>
                </div>
                <div className="w-full bg-purple-900/30 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full" style={{ width: '80%' }} />
                </div>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-2">Playlist Goal</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-2xl font-bold text-white">12/15</p>
                  <p className="text-muted-foreground text-sm">playlists</p>
                </div>
                <div className="w-full bg-purple-900/30 rounded-full h-2 mt-2">
                  <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full" style={{ width: '80%' }} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <MusicPlayer song={currentSong} />
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <Card className="bg-gradient-to-br from-purple-900/30 to-black border-purple-800 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-muted-foreground text-sm mb-1">{label}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        {icon}
      </div>
    </Card>
  );
}
