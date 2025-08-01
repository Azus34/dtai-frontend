import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './components/dashboard/AdminDashboard';
import NotFoundPage from './pages/NotFoundPage';
import PrivateRoute from './components/common/PrivateRoute';
import UserForm from './pages/userForm';
import HomePage from './pages/HomePage';
import NoticiasPage from './pages/NoticiasPage';
import EventosPage from './pages/EventosPage';
import ProgramasPage from './pages/ProgramasPage';
import SobrePage from './pages/SobrePage';
import DashboardLayout from './components/common/DashboardLayout';
import LayoutPublico from './components/common/LayoutPublico';
import EventsPage from './pages/admin/events';
import EventForm from './pages/EventForm';
import NewsPage from './pages/admin/news';
import NewsForm from './pages/NewsForm';
import ReportesAdmin from './pages/admin/reportes';
import ProgramsPage from './pages/admin/programs';
import ActividadPage from './pages/admin/actividad';
import ProgramsForm from './pages/ProgramForm';
import DashboardPage from './pages/docente/DashboardPage';
import AlumnosPage from './pages/docente/AlumnosPage';

export default function AppRoutes() {
  return (
    <Routes>

      {/* Rutas públicas */}
      <Route path="/" element={<LayoutPublico />}>
        <Route index element={<HomePage />} />
        <Route path="noticias" element={<NoticiasPage />} />
        <Route path="eventos" element={<EventosPage />} />
        <Route path="programas" element={<ProgramasPage />} />
        <Route path="sobre" element={<SobrePage />} />
      </Route>

      <Route path="/login" element={<LoginPage />} />

      {/* Admin */}
      <Route path="/admin" element={<PrivateRoute role="administrador" />}>
        <Route element={<DashboardLayout role="administrador" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="events/new" element={<EventForm />} />
          <Route path="events/edit/:id" element={<EventForm />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="news/new" element={<NewsForm />} />
          <Route path="news/edit/:id" element={<NewsForm />} />
          <Route path="programs" element={<ProgramsPage />} />
          <Route path="programs/new" element={<ProgramsForm />} />
          <Route path="programs/edit/:id" element={<ProgramsForm />} />
          <Route path="users/new" element={<UserForm />} />
          <Route path="users/edit/:id" element={<UserForm />} />
          <Route path="reportes" element={<ReportesAdmin />} />
          <Route path="actividad" element={<ActividadPage />} />
        </Route>
      </Route>

      {/* Teacher */}
      <Route path="/docente" element={<PrivateRoute role="docente" />}>
        <Route element={<DashboardLayout role="docente" />}>
          <Route index element={<DashboardPage />} />
          <Route path="alumnos" element={<AlumnosPage />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
