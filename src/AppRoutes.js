import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './components/dashboard/AdminDashboard';
import TeacherDashboard from './components/dashboard/TeacherDashboard';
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
          <Route path="events" element={<div>Eventos (pendiente)</div>} />
          <Route path="news" element={<div>Noticias (pendiente)</div>} />
          <Route path="users/new" element={<UserForm />} />
          <Route path="users/edit/:id" element={<UserForm />} />
        </Route>
      </Route>

      {/* Teacher */}
      <Route path="/teacher" element={<PrivateRoute role="docente" />}>
        <Route element={<DashboardLayout role="docente" />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="history" element={<div>Historial (pendiente)</div>} />
          <Route path="ai" element={<div>IA Asistida (pendiente)</div>} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
