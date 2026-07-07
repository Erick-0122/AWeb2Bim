import { useState } from "react";
import { useLocation } from "wouter";
import { Disc3, Plus, X } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AlbumCard from "@/components/AlbumCard";
import { useMusic } from "@/hooks/useMusic";

export default function Albums() {
  const { albums, createAlbum, deleteAlbum } = useMusic();
  const [, setLocation] = useLocation();
  const [modalOpen, setModalOpen] = useState(false);
  const [albumName, setAlbumName] = useState("");

  const handleCreate = () => {
    if (!albumName.trim()) return;
    createAlbum(albumName);
    setAlbumName("");
    setModalOpen(false);
  };

  const closeModal = () => {
    setModalOpen(false);
    setAlbumName("");
  };

  return (
    <div className="flex h-screen bg-slate-950">
      <Sidebar />

      <main className="flex-1 ml-64 overflow-auto">
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
          <Navbar
            icon={<Disc3 className="w-6 h-6 text-white" />}
            title="Meus Álbuns"
            subtitle={`${albums.length} ${albums.length === 1 ? "álbum" : "álbuns"}`}
            gradient="from-blue-500 to-cyan-500"
            headerGradient="from-blue-900/40 via-slate-900/40 to-slate-900/40"
            titleGradient="from-blue-200 to-cyan-200"
            actions={
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-2 px-4 rounded-md"
              >
                <Plus className="w-4 h-4" />
                Novo Álbum
              </button>
            }
          />

          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              {albums.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <Disc3 className="w-16 h-16 text-slate-600 mb-4" />
                  <h3 className="text-xl font-semibold text-slate-300 mb-2">
                    Nenhum álbum criado
                  </h3>
                  <p className="text-slate-500 mb-6">
                    Crie seu primeiro álbum e comece a organizar suas músicas!
                  </p>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-2 px-6 rounded-md"
                  >
                    <Plus className="w-4 h-4" />
                    Criar Álbum
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {albums.map((album) => (
                    <AlbumCard
                      key={album.id}
                      album={album}
                      onClick={() => setLocation(`/albums/${album.id}`)}
                      onDelete={deleteAlbum}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl w-full max-w-md p-6 relative">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-slate-100 mb-4">Criar Novo Álbum</h2>
            <label className="block text-sm text-slate-400 mb-2">Título do álbum</label>
            <input
              autoFocus
              type="text"
              value={albumName}
              onChange={(e) => setAlbumName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              placeholder="Ex: Minhas favoritas de verão"
              className="w-full px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 mb-6"
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded-md text-slate-300 hover:bg-slate-800"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreate}
                disabled={!albumName.trim()}
                className="px-4 py-2 rounded-md bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Criar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
