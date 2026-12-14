import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, FileText, Wand2, Calendar, Image as ImageIcon, Sparkles, X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useAppStore } from '../../store/appStore';

const nav = [
  { to: '/dashboard',  label: 'Dashboard',  icon: LayoutDashboard },
  { to: '/projects',   label: 'Library',    icon: FileText      },
  { to: '/scheduler',  label: 'Scheduler',  icon: Calendar      },
  { to: '/media',      label: 'Media',      icon: ImageIcon     },
];

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-ink/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside className={clsx(
        'fixed lg:sticky top-0 left-0 h-screen w-64 shrink-0 border-r hairline bg-paper z-50 transition-transform duration-300',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        <div className="px-6 py-5 sm:py-7 hairline-b flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-sm bg-ink text-paper flex items-center justify-center font-serif text-lg shrink-0">
              Q
            </div>
            <div className="min-w-0">
              <div className="font-serif text-lg leading-none truncate">Quill & Thread</div>
              <div className="eyebrow mt-1">Content Studio</div>
            </div>
          </div>
          <button
            onClick={toggleSidebar}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-sm hover:bg-paper-dark shrink-0"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="px-3 py-4 sm:py-6 space-y-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => window.innerWidth < 1024 && toggleSidebar()}
              className={({ isActive }) => clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors',
                isActive
                  ? 'bg-ink text-paper'
                  : 'text-ink-soft hover:bg-paper-dark'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span className="tracking-wide truncate">{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mx-5 mt-6 sm:mt-8 p-4 sm:p-5 border border-rule rounded-sm bg-white">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} />
            <span className="eyebrow">RAG Style Memory</span>
          </div>
          <p className="text-xs text-ink-muted leading-relaxed">
            Your voice is indexed. Each repurpose learns from what you've written before.
          </p>
        </div>
      </aside>
    </>
  );
}