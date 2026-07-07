import { useEffect, useRef, useState } from "react";
import { Check, Heart, ListPlus, X } from "lucide-react";
import type { Album, Song } from "@/types";

interface MusicCardProps {
  song: Song;
  isFavorite: boolean;
  onToggleFavorite: (songId: number) => void;
  albums?: Album[];
  onAddToAlbum?: (albumId: string, songId: number) => void;
  onRemoveFromAlbum?: (songId: number) => void;
}

export default function MusicCard({
  song,
  isFavorite,
  onToggleFavorite,
  albums,
  onAddToAlbum,
  onRemoveFromAlbum,
}: MusicCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [menuOpen]);

  return (
    <div className="music-card bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden hover:border-purple-500/50 transition-colors">
      <img src={song.albumCover} alt={song.title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-slate-100 truncate">{song.title}</h3>
        <p className="text-slate-400 text-sm truncate">{song.artist}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs bg-purple-500/20 text-purple-200 px-2 py-1 rounded">
            {song.genre}
          </span>
          <span className="text-xs text-slate-500">{song.releaseYear}</span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => onToggleFavorite(song.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 text-sm py-2 px-2 rounded-md transition-colors ${
              isFavorite
                ? "bg-pink-500 hover:bg-pink-600 text-white"
                : "bg-purple-500 hover:bg-purple-600 text-white"
            }`}
          >
            <Heart className="w-4 h-4" fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "Favoritado" : "Favoritar"}
          </button>

          {albums && onAddToAlbum && (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((open) => !open)}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md"
                title="Adicionar a um álbum"
              >
                <ListPlus className="w-4 h-4" />
              </button>

              {menuOpen && (
                <div className="absolute right-0 bottom-full mb-2 w-52 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-20 overflow-hidden">
                  <p className="text-xs text-slate-400 px-3 py-2 border-b border-slate-700">
                    Adicionar ao álbum
                  </p>
                  {albums.length === 0 ? (
                    <p className="text-xs text-slate-500 px-3 py-3">
                      Nenhum álbum criado ainda
                    </p>
                  ) : (
                    <ul className="max-h-40 overflow-auto">
                      {albums.map((album) => {
                        const already = album.songs.includes(song.id);
                        return (
                          <li key={album.id}>
                            <button
                              onClick={() => {
                                if (!already) onAddToAlbum(album.id, song.id);
                                setMenuOpen(false);
                              }}
                              disabled={already}
                              className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-2 ${
                                already
                                  ? "text-slate-500 cursor-default"
                                  : "text-slate-200 hover:bg-slate-700"
                              }`}
                            >
                              <span className="truncate">{album.name}</span>
                              {already && <Check className="w-4 h-4 text-green-400 shrink-0" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )}

          {onRemoveFromAlbum && (
            <button
              onClick={() => onRemoveFromAlbum(song.id)}
              className="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-md"
              title="Remover do álbum"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
