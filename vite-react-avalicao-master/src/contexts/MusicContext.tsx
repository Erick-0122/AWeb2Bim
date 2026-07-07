import { createContext, useEffect, useState, type ReactNode } from "react";
import type { Album, MusicContextType, Song } from "@/types";
import songsData from "@/data/songs.json";

export const MusicContext = createContext<MusicContextType | undefined>(undefined);

const FAVORITES_KEY = "soundwave:favorites";
const ALBUMS_KEY = "soundwave:albums";

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

interface MusicProviderProps {
  children: ReactNode;
}

export function MusicProvider({ children }: MusicProviderProps) {
  const [songs] = useState<Song[]>(songsData as Song[]);
  const [favorites, setFavorites] = useState<number[]>(() =>
    loadFromStorage<number[]>(FAVORITES_KEY, [])
  );
  const [albums, setAlbums] = useState<Album[]>(() =>
    loadFromStorage<Album[]>(ALBUMS_KEY, [])
  );

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(ALBUMS_KEY, JSON.stringify(albums));
  }, [albums]);

  const addToFavorites = (songId: number) => {
    setFavorites((prev) => (prev.includes(songId) ? prev : [...prev, songId]));
  };

  const removeFromFavorites = (songId: number) => {
    setFavorites((prev) => prev.filter((id) => id !== songId));
  };

  const createAlbum = (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    const newAlbum: Album = {
      id: createId(),
      name: trimmed,
      cover: "",
      songs: [],
      createdAt: Date.now(),
    };

    setAlbums((prev) => [...prev, newAlbum]);
  };

  const addSongToAlbum = (albumId: string, songId: number) => {
    setAlbums((prev) =>
      prev.map((album) => {
        if (album.id !== albumId || album.songs.includes(songId)) return album;
        const song = songs.find((s) => s.id === songId);
        return {
          ...album,
          songs: [...album.songs, songId],
          cover: album.cover || song?.albumCover || "",
        };
      })
    );
  };

  const removeSongFromAlbum = (albumId: string, songId: number) => {
    setAlbums((prev) =>
      prev.map((album) => {
        if (album.id !== albumId) return album;
        const remainingSongs = album.songs.filter((id) => id !== songId);
        const stillHasCoverSong = remainingSongs.length > 0;
        const firstSong = songs.find((s) => s.id === remainingSongs[0]);
        return {
          ...album,
          songs: remainingSongs,
          cover: stillHasCoverSong ? firstSong?.albumCover || album.cover : "",
        };
      })
    );
  };

  const deleteAlbum = (albumId: string) => {
    setAlbums((prev) => prev.filter((album) => album.id !== albumId));
  };

  const updateAlbumCover = (albumId: string, cover: string) => {
    setAlbums((prev) =>
      prev.map((album) => (album.id === albumId ? { ...album, cover } : album))
    );
  };

  const value: MusicContextType = {
    songs,
    favorites,
    albums,
    addToFavorites,
    removeFromFavorites,
    createAlbum,
    addSongToAlbum,
    removeSongFromAlbum,
    deleteAlbum,
    updateAlbumCover,
  };

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}
