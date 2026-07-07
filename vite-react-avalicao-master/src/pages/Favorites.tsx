import { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import SearchBar from "@/components/SearchBar";
import MusicCard from "@/components/MusicCard";
import { useMusic } from "@/hooks/useMusic";

export default function Favorites() {
  const { songs, favorites, removeFromFavorites } = useMusic();
  const [search, setSearch] = useState("");

  const favoriteSongs = useMemo(
    () => songs.filter((song) => favorites.includes(song.id)),
    [songs, favorites]
  );

  const filteredSongs = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return favoriteSongs;
    return favoriteSongs.filter((song) => song.title.toLowerCase().includes(term));
  }, [favoriteSongs, search]);

  return (
    <div className="flex h-screen bg-slate-950">
      <Sidebar />

      <main className="flex-1 ml-64 overflow-auto">
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <Navbar
            icon={<Heart className="w-6 h-6 text-white" />}
            title="Meus Favoritos"
            subtitle={`${favoriteSongs.length} ${
              favoriteSongs.length === 1 ? "música favoritada" : "músicas favoritadas"
            }`}
            gradient="from-pink-500 to-rose-500"
            headerGradient="from-pink-900/40 via-slate-900/40 to-slate-900/40"
            titleGradient="from-pink-200 to-rose-200"
          >
            {favoriteSongs.length > 0 && (
              <SearchBar value={search} onChange={setSearch} placeholder="Buscar nos favoritos..." />
            )}
          </Navbar>

          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              {favoriteSongs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <Heart className="w-16 h-16 text-slate-600 mb-4" />
                  <h3 className="text-xl font-semibold text-slate-300 mb-2">
                    Nenhum favorito ainda
                  </h3>
                  <p className="text-slate-500">Comece adicionando músicas aos seus favoritos!</p>
                </div>
              ) : filteredSongs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <Heart className="w-16 h-16 text-slate-600 mb-4" />
                  <h3 className="text-xl font-semibold text-slate-300 mb-2">
                    Nenhum resultado encontrado
                  </h3>
                  <p className="text-slate-500">Tente buscar por outro título</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {filteredSongs.map((song) => (
                    <MusicCard
                      key={song.id}
                      song={song}
                      isFavorite={true}
                      onToggleFavorite={removeFromFavorites}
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
