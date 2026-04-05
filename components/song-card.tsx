'use client';

import { Play, Pause, Heart, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface SongCardProps {
  song: {
    id: number | string;
    title: string;
    artist?: { name: string } | string;
    genre?: { name: string } | string;
    mood?: string;
    duration?: number;
    cover_url?: string;
    coverImage?: string;
  };
  isPlaying?: boolean;
  isFavorite?: boolean;
  onPlay?: () => void;
  onFavorite?: () => void;
  onAddToPlaylist?: () => void;
}

export function SongCard({ 
  song, 
  isPlaying = false,
  isFavorite = false, 
  onPlay, 
  onFavorite,
  onAddToPlaylist 
}: SongCardProps) {
  // Normalize data - handle both API and mock data formats
  const artistName = typeof song.artist === 'string' 
    ? song.artist 
    : song.artist?.name || 'Unknown Artist';
  
  const genreName = typeof song.genre === 'string'
    ? song.genre
    : song.genre?.name || 'Unknown';
  
  const coverImage = song.cover_url || song.coverImage || 'https://via.placeholder.com/300?text=No+Cover';
  const mood = song.mood || 'Unknown';

  return (
    <div className="group relative bg-card rounded-lg overflow-hidden hover:bg-card/90 transition-all cursor-pointer border border-border">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={coverImage}
          alt={song.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onPlay?.();
            }}
            className="rounded-full h-10 w-10 p-0 bg-purple-600 hover:bg-purple-700"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 ml-0.5" />
            )}
          </Button>
          
          <Button
            size="sm"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              onFavorite?.();
            }}
            className="rounded-full h-10 w-10 p-0 hover:bg-white/20"
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
          </Button>
        </div>

        <div className="absolute top-2 right-2">
          <div className="bg-black/60 px-2 py-1 rounded text-xs font-semibold text-purple-400">
            {mood}
          </div>
        </div>
      </div>

      <div className="p-3">
        <p className="text-sm font-semibold truncate text-foreground group-hover:text-purple-400 transition-colors">
          {song.title}
        </p>
        <p className="text-xs text-muted-foreground truncate">{artistName}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-muted-foreground">{genreName}</span>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                <MoreVertical className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onPlay?.()}>
                {isPlaying ? 'Pause' : 'Play'}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onFavorite?.()}>
                {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAddToPlaylist?.()}>
                Add to Playlist
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
