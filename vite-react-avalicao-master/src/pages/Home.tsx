import { useMemo, useState } from "react";
import { Music } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import MusicCard from "@/components/MusicCard";
import { useMusic } from "@/hooks/useMusic";

export default function Home() {
  const { songs, favorites, addToFavorites, removeFromFavorites, albums, addSongToAlbum } =
    useMusic();
  const [search, setSearch] = useState("");

  const filteredSongs = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return songs;
    return songs.filter((song) => song.title.toLowerCase().includes(term));
  }, [songs, search]);

  const handleToggleFavorite = (songId: number) => {
    if (favorites.includes(songId)) {
      removeFromFavorites(songId);
    } else {
      addToFavorites(songId);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950">
      <Sidebar />

      <main className="flex-1 ml-64 overflow-auto">
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <Navbar
            icon={<Music className="w-6 h-6 text-white" />}
            title="Descubra Música"
            subtitle={`Explore nossa coleção de ${songs.length} músicas incríveis`}
          >
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Buscar por título, artista ou gênero..."
            />
          </Navbar>

          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              {filteredSongs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <Music className="w-16 h-16 text-slate-600 mb-4" />
                  <h3 className="text-xl font-semibold text-slate-300 mb-2">
                    Nenhuma música encontrada
                  </h3>
                  <p className="text-slate-500">Tente buscar por outro título</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {filteredSongs.map((song) => (
                    <MusicCard
                      key={song.id}
                      song={song}
                      isFavorite={favorites.includes(song.id)}
                      onToggleFavorite={handleToggleFavorite}
                      albums={albums}
                      onAddToAlbum={addSongToAlbum}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
