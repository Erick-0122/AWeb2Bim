import type { ReactNode } from "react";

interface NavbarProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  gradient?: string;
  headerGradient?: string;
  titleGradient?: string;
  actions?: ReactNode;
  children?: ReactNode;
}

export default function Navbar({
  icon,
  title,
  subtitle,
  gradient = "from-purple-500 to-pink-500",
  headerGradient = "from-purple-900/40 via-slate-900/40 to-slate-900/40",
  titleGradient = "from-purple-200 to-pink-200",
  actions,
  children,
}: NavbarProps) {
  return (
    <div
      className={`bg-gradient-to-r ${headerGradient} backdrop-blur-md border-b border-slate-800/50 sticky top-0 z-30 p-6`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <div className={`p-3 bg-gradient-to-br ${gradient} rounded-lg`}>{icon}</div>
            <div>
              <h1
                className={`text-3xl font-bold bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent`}
              >
                {title}
              </h1>
              <p className="text-slate-400 text-sm mt-1">{subtitle}</p>
            </div>
          </div>
          {actions}
        </div>
        {children}
      </div>
    </div>
  );
}
