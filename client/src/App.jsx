import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { EditorPage } from './pages/EditorPage';
import { RepurposePage } from './pages/RepurposePage';
import { SchedulerPage } from './pages/SchedulerPage';
import { MediaPage } from './pages/MediaPage';

export default function App() {
  return (
    <div className="grain min-h-screen">
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/new" element={<EditorPage />} />
          <Route path="/projects/:id" element={<EditorPage />} />
          <Route path="/repurpose/:projectId" element={<RepurposePage />} />
          <Route path="/scheduler" element={<SchedulerPage />} />
          <Route path="/media" element={<MediaPage />} />
        </Routes>
      </AppShell>
    </div>
  );
}