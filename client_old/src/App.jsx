import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './data/AppContext';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import SceneList from './pages/Scenes/SceneList';
import SceneDetail from './pages/Scenes/SceneDetail';
import ScheduleCalendar from './pages/Schedule/ScheduleCalendar';
import ShootDayList from './pages/ShootDay/ShootDayList';
import ShootDayDetail from './pages/ShootDay/ShootDayDetail';
import CallSheetList from './pages/CallSheet/CallSheetList';
import CallSheetCreate from './pages/CallSheet/CallSheetCreate';
import CallSheetPreview from './pages/CallSheet/CallSheetPreview';
import CastCrew from './pages/CastCrew/CastCrew';
import Locations from './pages/Locations/Locations';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="scenes" element={<SceneList />} />
            <Route path="scenes/:id" element={<SceneDetail />} />
            <Route path="schedule" element={<ScheduleCalendar />} />
            <Route path="shoot-days" element={<ShootDayList />} />
            <Route path="shoot-days/:id" element={<ShootDayDetail />} />
            <Route path="call-sheets" element={<CallSheetList />} />
            <Route path="call-sheets/new" element={<CallSheetCreate />} />
            <Route path="call-sheets/:id" element={<CallSheetPreview />} />
            <Route path="cast-crew" element={<CastCrew />} />
            <Route path="locations" element={<Locations />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
