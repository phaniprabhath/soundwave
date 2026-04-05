'use client';

import { useState, useEffect, useCallback } from 'react';

export function useSongs(mood?: string | null, language?: string | null) {
  const [songs, setSongs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchSongs = async () => {
      setIsLoading(true);
      setIsError(false);
      
      try {
        const params = new URLSearchParams();
        if (mood) params.append('mood', mood);
        if (language) params.append('language', language);
        
        const res = await fetch(`/api/songs?${params.toString()}`);
        const data = await res.json();
        
        if (Array.isArray(data)) {
          setSongs(data);
        } else {
          setSongs([]);
        }
      } catch (error) {
        console.error('[v0] Error fetching songs:', error);
        setIsError(true);
        setSongs([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSongs();
  }, [mood, language]);

  return { songs, isLoading, isError };
}

export function useArtists(language?: string | null) {
  const [artists, setArtists] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchArtists = async () => {
      setIsLoading(true);
      setIsError(false);
      
      try {
        const params = new URLSearchParams();
        if (language) params.append('language', language);
        
        const res = await fetch(`/api/artists?${params.toString()}`);
        const data = await res.json();
        
        if (Array.isArray(data)) {
          setArtists(data);
        } else {
          setArtists([]);
        }
      } catch (error) {
        console.error('[v0] Error fetching artists:', error);
        setIsError(true);
        setArtists([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArtists();
  }, [language]);

  return { artists, isLoading, isError };
}

export function usePlaylists() {
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchPlaylists = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    
    try {
      const res = await fetch('/api/playlists');
      const data = await res.json();
      
      if (Array.isArray(data)) {
        setPlaylists(data);
      } else {
        setPlaylists([]);
      }
    } catch (error) {
      console.error('[v0] Error fetching playlists:', error);
      setIsError(true);
      setPlaylists([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlaylists();
  }, [fetchPlaylists]);

  const mutate = useCallback(() => {
    return fetchPlaylists();
  }, [fetchPlaylists]);

  return { playlists, isLoading, isError, mutate };
}
