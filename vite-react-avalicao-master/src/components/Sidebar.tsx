import { Link, useLocation } from "wouter";
import { Disc3, Heart, Home, Music } from "lucide-react";
import { useMusic } from "@/hooks/useMusic";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/favorites", label: "Favoritos", icon: Heart },
  { path: "/albums", label: "Álbuns", icon: Disc3 },
];

export default function Sidebar() {
  const [location] = useLocation();
  const { favorites } = useMusic();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-black border-r border-slate-800 flex flex-col p-6 z-40">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 mb-8 group cursor-pointer">
        <div className="p-2.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-all">
          <Music className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-bold bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
          SoundWave
        </span>
      </Link>

      {/* Navegação */}
      <nav className="flex-1 space-y-2">
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = location === path;
          return (
            <Link
              key={path}
              href={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative ${
                active
                  ? "bg-purple-500/20 text-purple-200"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium flex-1">{label}</span>
              {path === "/favorites" && favorites.length > 0 && (
                <span className="bg-pink-500 text-white text-xs font-bold rounded-full h-5 min-w-5 px-1.5 flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-500 text-center">© 2026 SoundWave Music</p>
      </div>
    </aside>
  );
}
