import { useParams, useLocation } from "wouter";
import { ArrowLeft, Disc3, ListMusic, Trash2 } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import MusicCard from "@/components/MusicCard";
import { useMusic } from "@/hooks/useMusic";

export default function AlbumDetail() {
  const { id } = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const {
    albums,
    songs,
    favorites,
    addToFavorites,
    removeFromFavorites,
    deleteAlbum,
    removeSongFromAlbum,
  } = useMusic();

  const album = albums.find((a) => a.id === id);

  if (!album) {
    return (
      <div className="flex h-screen bg-slate-950">
        <Sidebar />
        <main className="flex-1 ml-64 overflow-auto">
          <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center text-center p-6">
            <Disc3 className="w-16 h-16 text-slate-600 mb-4" />
            <h3 className="text-xl font-semibold text-slate-300 mb-2">Álbum não encontrado</h3>
            <p className="text-slate-500 mb-6">Este álbum pode ter sido removido.</p>
            <button
              onClick={() => setLocation("/albums")}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-2 px-4 rounded-md"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para Álbuns
            </button>
          </div>
        </main>
      </div>
    );
  }

  const albumSongs = songs.filter((song) => album.songs.includes(song.id));

  const handleToggleFavorite = (songId: number) => {
    if (favorites.includes(songId)) {
      removeFromFavorites(songId);
    } else {
      addToFavorites(songId);
    }
  };

  const handleDeleteAlbum = () => {
    deleteAlbum(album.id);
    setLocation("/albums");
  };

  return (
    <div className="flex h-screen bg-slate-950">
      <Sidebar />

      <main className="flex-1 ml-64 overflow-auto">
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 backdrop-blur-md border-b border-slate-800/50 sticky top-0 z-30 p-6">
            <div className="max-w-7xl mx-auto">
              <button
                onClick={() => setLocation("/albums")}
                className="inline-flex items-center gap-2 mb-6 text-slate-300 hover:text-slate-100 text-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </button>

              <div className="flex items-start gap-6 flex-wrap">
                <div className="flex-shrink-0 w-48 h-48 rounded-lg overflow-hidden shadow-lg shadow-purple-500/30 bg-slate-800 flex items-center justify-center">
                  {album.cover ? (
                    <img
                      src={album.cover}
                      alt={album.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ListMusic className="w-16 h-16 text-slate-600" />
                  )}
                </div>

                <div className="flex-1 pt-4">
                  <h1 className="text-4xl font-bold text-slate-100 mb-2">{album.name}</h1>
                  <p className="text-slate-400 mb-6">
                    {albumSongs.length} {albumSongs.length === 1 ? "música" : "músicas"}
                  </p>

                  <button
                    onClick={handleDeleteAlbum}
                    className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-300 py-2 px-4 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Deletar Álbum
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              {albumSongs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <ListMusic className="w-16 h-16 text-slate-600 mb-4" />
                  <h3 className="text-xl font-semibold text-slate-300 mb-2">
                    Nenhuma música neste álbum
                  </h3>
                  <p className="text-slate-500">Adicione músicas a este álbum na página inicial</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {albumSongs.map((song) => (
                    <MusicCard
                      key={song.id}
                      song={song}
                      isFavorite={favorites.includes(song.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onRemoveFromAlbum={(songId) => removeSongFromAlbum(album.id, songId)}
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
