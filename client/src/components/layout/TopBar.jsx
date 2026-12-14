import { Link } from 'react-router-dom';
import { Plus, Search, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAppStore } from '../../store/appStore';
import { initials } from '../../lib/format';
import { useState } from 'react';

export function TopBar() {
  const { user, toggleSidebar, sidebarOpen } = useAppStore();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="hairline-b bg-paper/80 backdrop-blur sticky top-0 z-20">
      <div className="px-4 sm:px-6 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-3 max-w-[1400px] mx-auto">
        
        {/* Left: Menu + Search */}
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {/* Hamburger - always visible on mobile, hidden on desktop */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden shrink-0 w-9 h-9 flex items-center justify-center rounded-sm border border-rule hover:bg-paper-dark"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" strokeWidth={1.75} />}
          </button>

          {/* Search - icon button on mobile, full input on desktop */}
          <div className="flex-1 min-w-0">
            {/* Mobile: just an icon button that expands */}
            <button
              onClick={() => setSearchOpen(true)}
              className="sm:hidden w-9 h-9 flex items-center justify-center rounded-sm border border-rule hover:bg-paper-dark"
              aria-label="Search"
            >
              <Search className="w-4 h-4 text-ink-muted" strokeWidth={1.75} />
            </button>

            {/* Desktop: full search bar */}
            <div className="hidden sm:flex items-center gap-2 px-3 h-9 border border-rule rounded-sm bg-white max-w-md w-full">
              <Search className="w-4 h-4 text-ink-muted shrink-0" strokeWidth={1.75} />
              <input
                placeholder="Search projects, posts, threads…"
                className="bg-transparent outline-none text-sm flex-1 min-w-0 placeholder:text-ink-muted"
              />
              <kbd className="hidden md:inline text-[10px] text-ink-muted border border-rule px-1.5 py-0.5 rounded-sm">⌘K</kbd>
            </div>
          </div>

          {/* Mobile search overlay */}
          {searchOpen && (
            <div className="fixed inset-0 bg-paper z-50 sm:hidden flex flex-col">
              <div className="h-14 px-4 flex items-center gap-2 hairline-b">
                <input
                  autoFocus
                  placeholder="Search…"
                  className="flex-1 bg-transparent outline-none text-base"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="w-9 h-9 flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right: Actions + Avatar */}
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/projects/new">
            <Button size="sm" className="px-2 sm:px-4">
              <Plus className="w-4 h-4" strokeWidth={2} />
              <span className="hidden sm:inline">New Project</span>
            </Button>
          </Link>
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-accent text-paper flex items-center justify-center text-xs font-medium">
            {initials(user.name)}
          </div>
        </div>
      </div>
    </header>
  );
}