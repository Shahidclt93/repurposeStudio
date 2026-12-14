import { create } from 'zustand';

const DEMO_USER_ID = '00000000-0000-0000-0000-000000000001';

// Start closed on mobile, open on desktop
const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;

export const useAppStore = create((set) => ({
  user: { id: DEMO_USER_ID, name: 'A. Writer', email: 'writer@quill.co' },
  sidebarOpen: isDesktop,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),
  openSidebar: () => set({ sidebarOpen: true }),
  activeProjectId: null,
  setActiveProject: (id) => set({ activeProjectId: id }),
}));