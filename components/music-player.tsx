'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

interface MusicPlayerProps {
  song: {
    id: number | string;
    title: string;
    artist?: { name: string } | string;
    duration?: number;
    cover_url?: string;
    coverImage?: string;
  } | null;
  isPlaying?: boolean;
  isFavorite?: boolean;
  onNext?: () => void;
  onPrevious?: () => void;
  onFavorite?: () => void;
}

export function MusicPlayer({ 
  song, 
  isPlaying: initialIsPlaying = false,
  isFavorite = false,
  onNext, 
  onPrevious,
  onFavorite
}: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(initialIsPlaying);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState([70]);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsPlaying(initialIsPlaying);
  }, [initialIsPlaying]);

  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleSeek = (value: number[]) => {
    setCurrentTime(value[0]);
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
    }
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value);
    if (audioRef.current) {
      audioRef.current.volume = value[0] / 100;
    }
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (!song) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-900 to-black border-t border-purple-800 p-4 z-40">
        <div className="flex items-center justify-center h-16 text-muted-foreground">
          Select a song to play
        </div>
      </div>
    );
  }

  // Normalize data - handle both API and mock data formats
  const artistName = typeof song.artist === 'string' 
    ? song.artist 
    : song.artist?.name || 'Unknown Artist';
  
  const coverImage = song.cover_url || song.coverImage || 'https://via.placeholder.com/100?text=No+Cover';
  const duration = song.duration || 240;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-purple-900 to-black border-t border-purple-800 p-4 z-40">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => onNext?.()}
      />
      
      {/* Progress Bar */}
      <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
        <span>{formatTime(currentTime)}</span>
        <Slider
          value={[currentTime]}
          max={duration}
          step={0.1}
          onValueChange={handleSeek}
          className="flex-1"
        />
        <span>{formatTime(duration)}</span>
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <img
            src={coverImage}
            alt={song.title}
            className="w-14 h-14 rounded object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate text-white">{song.title}</p>
            <p className="text-xs text-purple-300 truncate">{artistName}</p>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={onFavorite}
            className="h-8 w-8 p-0 flex-shrink-0"
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}`} />
          </Button>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 mx-4">
          <Button
            size="sm"
            variant="ghost"
            onClick={onPrevious}
            className="h-8 w-8 p-0"
          >
            <SkipBack className="h-4 w-4" />
          </Button>

          <Button
            size="sm"
            onClick={handlePlayPause}
            className="h-10 w-10 p-0 bg-purple-600 hover:bg-purple-700 rounded-full"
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
            onClick={onNext}
            className="h-8 w-8 p-0"
          >
            <SkipForward className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2 w-32 flex-shrink-0">
          <Volume2 className="h-4 w-4 text-muted-foreground" />
          <Slider
            value={volume}
            max={100}
            step={1}
            onValueChange={handleVolumeChange}
            className="flex-1"
          />
        </div>

        <Button
          size="sm"
          variant="ghost"
          className="h-8 w-8 p-0 ml-2"
        >
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
