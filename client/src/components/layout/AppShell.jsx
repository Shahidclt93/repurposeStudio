import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar />
        <main className="flex-1 px-8 py-8 lg:px-12 lg:py-10 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
        <footer className="hairline-t px-8 py-5 text-xs text-ink-muted flex items-center justify-between">
          <span className="font-serif italic">Quill & Thread · est. 2026</span>
          <span>Crafted for makers who write first.</span>
        </footer>
      </div>
    </div>
  );
}