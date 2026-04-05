// Database types and mock data storage
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  createdAt: Date;
  avatar?: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  genre: string;
  mood: 'happy' | 'sad' | 'focus' | 'party' | 'romantic';
  duration: number;
  audioUrl: string;
  coverImage: string;
  lyrics?: string;
  createdAt: Date;
}

export interface Playlist {
  id: string;
  name: string;
  userId: string;
  songs: string[];
  createdAt: Date;
}

export interface ListeningHistory {
  id: string;
  userId: string;
  songId: string;
  playedAt: Date;
}

export interface ListeningRoom {
  id: string;
  roomId: string;
  hostId: string;
  currentSong?: string;
  users: string[];
  createdAt: Date;
}

export interface Message {
  id: string;
  roomId: string;
  userId: string;
  message: string;
  timestamp: Date;
}

// Mock database
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'hashed_password_123',
    createdAt: new Date('2024-01-01'),
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  },
];

export const mockSongs: Song[] = [
  {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Luna Wave',
    genre: 'Electronic',
    mood: 'focus',
    duration: 245,
    audioUrl: '/audio/midnight-dreams.mp3',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
    lyrics: '[00:00] Verse 1...',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    title: 'Summer Vibes',
    artist: 'Solar Kings',
    genre: 'Pop',
    mood: 'happy',
    duration: 210,
    audioUrl: '/audio/summer-vibes.mp3',
    coverImage: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=400&fit=crop',
    lyrics: '[00:00] Verse 1...',
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    title: 'Rainy Day Blues',
    artist: 'Cloud Nine',
    genre: 'Blues',
    mood: 'sad',
    duration: 280,
    audioUrl: '/audio/rainy-blues.mp3',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
    lyrics: '[00:00] Verse 1...',
    createdAt: new Date('2024-01-12'),
  },
  {
    id: '4',
    title: 'Dance Floor Explosion',
    artist: 'Beat Droppers',
    genre: 'EDM',
    mood: 'party',
    duration: 230,
    audioUrl: '/audio/dance-floor.mp3',
    coverImage: 'https://images.unsplash.com/photo-1508700115892-39ba58d1a66e?w=400&h=400&fit=crop',
    lyrics: '[00:00] Verse 1...',
    createdAt: new Date('2024-01-08'),
  },
  {
    id: '5',
    title: 'Love at First Sight',
    artist: 'Romantic Hearts',
    genre: 'Pop Ballad',
    mood: 'romantic',
    duration: 260,
    audioUrl: '/audio/love-first-sight.mp3',
    coverImage: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop',
    lyrics: '[00:00] Verse 1...',
    createdAt: new Date('2024-01-05'),
  },
];

export const mockPlaylists: Playlist[] = [
  {
    id: '1',
    name: 'Focus Mode',
    userId: '1',
    songs: ['1'],
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '2',
    name: 'Party Hits',
    userId: '1',
    songs: ['4'],
    createdAt: new Date('2024-01-18'),
  },
];

export const mockHistory: ListeningHistory[] = [];
export const mockRooms: ListeningRoom[] = [];
export const mockMessages: Message[] = [];
