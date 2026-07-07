import { Disc3, Trash2 } from "lucide-react";
import type { Album } from "@/types";

interface AlbumCardProps {
  album: Album;
  onClick: () => void;
  onDelete: (albumId: string) => void;
}

export default function AlbumCard({ album, onClick, onDelete }: AlbumCardProps) {
  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden hover:border-blue-500/50 transition-colors">
      <button onClick={onClick} className="block w-full text-left cursor-pointer">
        <div className="w-full h-40 bg-slate-800 flex items-center justify-center overflow-hidden">
          {album.cover ? (
            <img src={album.cover} alt={album.name} className="w-full h-full object-cover" />
          ) : (
            <Disc3 className="w-12 h-12 text-slate-600" />
          )}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-slate-100 truncate">{album.name}</h3>
          <p className="text-slate-400 text-sm">
            {album.songs.length} {album.songs.length === 1 ? "música" : "músicas"}
          </p>
        </div>
      </button>
      <div className="px-4 pb-4">
        <button
          onClick={() => onDelete(album.id)}
          className="w-full flex items-center justify-center gap-1.5 text-sm bg-red-500/10 hover:bg-red-500/20 text-red-300 py-2 px-2 rounded-md transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Remover
        </button>
      </div>
    </div>
  );
}
