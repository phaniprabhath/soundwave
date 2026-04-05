'use client';

import { useState } from 'react';
import { Sidebar } from '@/components/sidebar';
import { MusicPlayer } from '@/components/music-player';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Plus, Users, LogOut, Send } from 'lucide-react';
import { mockSongs } from '@/lib/db';
import type { ListeningRoom, Message } from '@/lib/db';

interface RoomWithDetails extends ListeningRoom {
  messages?: Message[];
}

export default function ListeningRoomsPage() {
  const [rooms, setRooms] = useState<RoomWithDetails[]>([
    {
      id: '1',
      roomId: 'room-001',
      hostId: '1',
      currentSong: '1',
      users: ['1', '2', '3'],
      createdAt: new Date(),
      messages: [
        { id: '1', roomId: 'room-001', userId: '1', message: 'Hey everyone!', timestamp: new Date() },
        { id: '2', roomId: 'room-001', userId: '2', message: 'This song is fire 🔥', timestamp: new Date() },
      ],
    },
  ]);

  const [selectedRoom, setSelectedRoom] = useState<RoomWithDetails | null>(rooms[0] || null);
  const [newRoomName, setNewRoomName] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [currentSong, setCurrentSong] = useState<any | null>(mockSongs[0]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleCreateRoom = () => {
    if (newRoomName.trim()) {
      const newRoom: RoomWithDetails = {
        id: Date.now().toString(),
        roomId: `room-${Date.now()}`,
        hostId: '1',
        currentSong: mockSongs[0].id,
        users: ['1'],
        createdAt: new Date(),
        messages: [],
      };
      setRooms([...rooms, newRoom]);
      setSelectedRoom(newRoom);
      setNewRoomName('');
    }
  };

  const handleJoinRoom = (room: RoomWithDetails) => {
    if (!room.users.includes('1')) {
      const updated = rooms.map(r =>
        r.id === room.id
          ? { ...r, users: [...r.users, '1'] }
          : r
      );
      setRooms(updated);
      setSelectedRoom(updated.find(r => r.id === room.id) || null);
    } else {
      setSelectedRoom(room);
    }
  };

  const handleLeaveRoom = (roomId: string) => {
    const updated = rooms.map(r =>
      r.id === roomId
        ? { ...r, users: r.users.filter(id => id !== '1') }
        : r
    );
    setRooms(updated);
    if (selectedRoom?.id === roomId) {
      setSelectedRoom(null);
    }
  };

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedRoom) {
      const newMessage: Message = {
        id: Date.now().toString(),
        roomId: selectedRoom.roomId,
        userId: '1',
        message: messageInput,
        timestamp: new Date(),
      };

      const updated = rooms.map(r =>
        r.id === selectedRoom.id
          ? { ...r, messages: [...(r.messages || []), newMessage] }
          : r
      );
      setRooms(updated);
      setSelectedRoom(updated.find(r => r.id === selectedRoom.id) || null);
      setMessageInput('');
    }
  };

  const handleNextSong = () => {
    const nextIndex = (currentIndex + 1) % mockSongs.length;
    setCurrentIndex(nextIndex);
    setCurrentSong(mockSongs[nextIndex]);
  };

  const handlePreviousSong = () => {
    const prevIndex = currentIndex === 0 ? mockSongs.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentSong(mockSongs[prevIndex]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Sidebar />

      <main className="ml-64 mr-0 flex-1 overflow-y-auto pb-32">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-b from-purple-950/50 to-black/50 backdrop-blur border-b border-purple-800 p-6 z-30">
          <h1 className="text-4xl font-bold text-white mb-2">Listening Rooms</h1>
          <p className="text-muted-foreground">Listen to music together in real-time</p>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Rooms List */}
          <aside className="lg:col-span-1">
            <Card className="bg-card border-purple-800 p-4 sticky top-24">
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Room name"
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    className="bg-primary/20 border-purple-700 text-white placeholder:text-muted-foreground text-sm"
                    onKeyPress={(e) => e.key === 'Enter' && handleCreateRoom()}
                  />
                  <Button
                    size="sm"
                    onClick={handleCreateRoom}
                    className="bg-purple-600 hover:bg-purple-700 px-3"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {rooms.map(room => {
                    const isInRoom = room.users.includes('1');
                    return (
                      <div
                        key={room.id}
                        className={`p-3 rounded cursor-pointer transition-all ${
                          selectedRoom?.id === room.id
                            ? 'bg-purple-600/50'
                            : 'hover:bg-purple-900/30'
                        }`}
                        onClick={() => !isInRoom && handleJoinRoom(room)}
                      >
                        <p className="text-sm font-medium text-white truncate">{room.roomId.replace('room-', 'Room ')}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <p className="text-xs text-muted-foreground">{room.users.length} listening</p>
                        </div>
                        {isInRoom && (
                          <Button
                            size="sm"
                            variant="destructive"
                            className="w-full mt-2 text-xs h-6"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleLeaveRoom(room.id);
                            }}
                          >
                            <LogOut className="h-3 w-3 mr-1" />
                            Leave
                          </Button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          </aside>

          {/* Room Content */}
          <div className="lg:col-span-2">
            {selectedRoom && selectedRoom.users.includes('1') ? (
              <div className="space-y-6">
                {/* Room Header */}
                <Card className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border-purple-800 p-6">
                  <h2 className="text-3xl font-bold text-white">{selectedRoom.roomId.replace('room-', 'Room ')}</h2>
                  <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{selectedRoom.users.length} people listening</span>
                  </div>
                </Card>

                {/* Currently Playing */}
                {currentSong && (
                  <Card className="bg-card border-purple-800 p-4">
                    <p className="text-sm font-semibold text-muted-foreground mb-3">Now Playing</p>
                    <div className="flex items-center gap-3">
                      <img
                        src={currentSong.coverImage}
                        alt={currentSong.title}
                        className="w-12 h-12 rounded object-cover"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-white">{currentSong.title}</p>
                        <p className="text-xs text-muted-foreground">{currentSong.artist}</p>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Chat */}
                <Card className="bg-card border-purple-800 flex flex-col h-80">
                  <div className="p-4 border-b border-purple-800 bg-card/50">
                    <p className="text-sm font-semibold text-white">Live Chat</p>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {selectedRoom.messages && selectedRoom.messages.length > 0 ? (
                      selectedRoom.messages.map(msg => (
                        <div key={msg.id} className="text-sm">
                          <p className="text-purple-300 font-medium">User {msg.userId}</p>
                          <p className="text-foreground text-xs mt-0.5">{msg.message}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-muted-foreground">No messages yet. Start the conversation!</p>
                    )}
                  </div>

                  <div className="p-3 border-t border-purple-800 flex gap-2">
                    <Input
                      placeholder="Send a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      className="bg-primary/20 border-purple-700 text-white placeholder:text-muted-foreground text-sm"
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <Button
                      size="sm"
                      onClick={handleSendMessage}
                      className="bg-purple-600 hover:bg-purple-700 px-3"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="bg-card border-purple-800 p-12 text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground mb-2">Join a listening room to get started</p>
                <p className="text-sm text-muted-foreground">Select a room from the list to join the conversation</p>
              </Card>
            )}
          </div>
        </div>
      </main>

      <MusicPlayer 
        song={currentSong} 
        onNext={handleNextSong}
        onPrevious={handlePreviousSong}
      />
    </div>
  );
}
