'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { MusicPlayer } from '@/components/music-player';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Mail, Calendar, Edit2, Save } from 'lucide-react';
import { mockUsers, mockSongs } from '@/lib/db';

export default function ProfilePage() {
  const [currentSong] = useState<any | null>(mockSongs[0]);
  const [userProfile, setUserProfile] = useState(mockUsers[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(userProfile);

  const handleSaveProfile = () => {
    setUserProfile(editedProfile);
    setIsEditing(false);
  };

  const stats = {
    totalSongsPlayed: 428,
    playlistsCreated: 12,
    favoriteGenre: 'Electronic',
    joinDate: userProfile.createdAt.toLocaleDateString(),
    totalFriends: 24,
    listeningStreak: 5,
  };

  const recentActivity = [
    { action: 'Played', item: 'Midnight Dreams', time: '2 hours ago' },
    { action: 'Added to playlist', item: 'Love at First Sight', time: '5 hours ago' },
    { action: 'Created playlist', item: 'Focus Mode', time: '1 day ago' },
    { action: 'Followed', item: 'Luna Wave', time: '2 days ago' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Sidebar />

      <main className="ml-64 mr-0 flex-1 overflow-y-auto pb-32">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-b from-purple-950/50 to-black/50 backdrop-blur border-b border-purple-800 p-6 z-30">
          <h1 className="text-4xl font-bold text-white mb-2">User Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile Card */}
          <Card className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-800 p-6">
            <div className="flex items-center gap-6">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-24 h-24 rounded-full border-2 border-purple-600"
              />
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white">{userProfile.name}</h2>
                <p className="text-muted-foreground">{userProfile.email}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Member since {stats.joinDate}
                </p>
              </div>
              <Button
                onClick={() => {
                  if (isEditing) {
                    handleSaveProfile();
                  } else {
                    setIsEditing(true);
                  }
                }}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit
                  </>
                )}
              </Button>
            </div>
          </Card>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="bg-card border-purple-800">
              <TabsTrigger value="overview" className="data-[state=active]:bg-purple-600">
                Overview
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-purple-600">
                Settings
              </TabsTrigger>
              <TabsTrigger value="activity" className="data-[state=active]:bg-purple-600">
                Activity
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatCard
                  label="Total Songs Played"
                  value={stats.totalSongsPlayed}
                  icon={<User className="h-5 w-5 text-purple-400" />}
                />
                <StatCard
                  label="Playlists Created"
                  value={stats.playlistsCreated}
                  icon={<User className="h-5 w-5 text-purple-400" />}
                />
                <StatCard
                  label="Friends"
                  value={stats.totalFriends}
                  icon={<User className="h-5 w-5 text-purple-400" />}
                />
              </div>

              {/* Preferences */}
              <Card className="bg-card border-purple-800 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Music Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Favorite Genre</p>
                    <p className="text-lg font-semibold text-white">{stats.favoriteGenre}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Listening Streak</p>
                    <p className="text-lg font-semibold text-white">{stats.listeningStreak} days</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card className="bg-card border-purple-800 p-6">
                <h3 className="text-xl font-bold text-white mb-4">
                  {isEditing ? 'Edit Profile' : 'Account Settings'}
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-white mb-2 block">Full Name</label>
                    {isEditing ? (
                      <Input
                        value={editedProfile.name}
                        onChange={(e) =>
                          setEditedProfile({ ...editedProfile, name: e.target.value })
                        }
                        className="bg-primary/20 border-purple-700 text-white"
                      />
                    ) : (
                      <p className="text-muted-foreground">{userProfile.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-white mb-2 block flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email Address
                    </label>
                    {isEditing ? (
                      <Input
                        type="email"
                        value={editedProfile.email}
                        onChange={(e) =>
                          setEditedProfile({ ...editedProfile, email: e.target.value })
                        }
                        className="bg-primary/20 border-purple-700 text-white"
                      />
                    ) : (
                      <p className="text-muted-foreground">{userProfile.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-medium text-white mb-2 block flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Member Since
                    </label>
                    <p className="text-muted-foreground">{stats.joinDate}</p>
                  </div>
                </div>
              </Card>

              {/* Privacy Settings */}
              <Card className="bg-card border-purple-800 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Privacy & Notifications</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Public Profile</p>
                      <p className="text-xs text-muted-foreground">Allow others to see your profile</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                  </div>
                  <div className="border-t border-purple-800 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Show Listening Status</p>
                      <p className="text-xs text-muted-foreground">Let friends see what you&apos;re playing</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                  </div>
                  <div className="border-t border-purple-800 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-white font-medium">Email Notifications</p>
                      <p className="text-xs text-muted-foreground">Receive updates about new music</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                  </div>
                </div>
              </Card>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity" className="space-y-6">
              <Card className="bg-card border-purple-800 p-6">
                <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 pb-4 border-b border-purple-800 last:border-0 last:pb-0"
                    >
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
            </TabsContent>
          </Tabs>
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
