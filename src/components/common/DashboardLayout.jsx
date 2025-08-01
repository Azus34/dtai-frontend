import { Outlet, useNavigate } from 'react-router-dom';
import { Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar, AppBar, Typography, CssBaseline } from '@mui/material';
import {
  Group,
  Event,
  Article,
  School,
  History,
  SmartToy,
  Logout
} from '@mui/icons-material';

const drawerWidth = 240;

const DashboardLayout = ({ role }) => {
  const navigate = useNavigate();

  const menuItems = {
    administrador: [
      { text: 'Gestión de Usuarios', icon: <Group />, path: '/admin' },
      { text: 'Eventos', icon: <Event />, path: '/admin/events' },
      { text: 'Noticias', icon: <Article />, path: '/admin/news' },
      { text: 'Programas', icon: <SmartToy />, path: '/admin/programs' },
      { text: 'Reportes', icon: <History />, path: '/admin/reportes' },
      { text: 'Actividad', icon: <School />, path: '/admin/actividad' }
    ],
    docente: [
      { text: 'En Riesgo', icon: <School />, path: '/docente/alumnos' },
      { text: 'Alumnos', icon: <Event />, path: '/docente/' },
      //{ text: 'Reportes', icon: <History />, path: '/docente/ReportesPage' },
    ]
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* AppBar con el gradiente verde */}
      <AppBar 
        position="fixed" 
        sx={{ 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          background: 'linear-gradient(to right, #004d40, #00695c)'
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ color: 'white' }}>
            Panel {role === 'administrador' ? 'Administrador' : 'Docente'}
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer con el gradiente verde */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: 'border-box',
            background: 'linear-gradient(to bottom, #004d40, #00695c)',
            color: 'white'
          }
        }}
      >
        <Toolbar />
        <List>
          {menuItems[role].map((item) => (
            <ListItem 
              button 
              key={item.text} 
              onClick={() => navigate(item.path)}
              sx={{
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
              }}
            >
              <ListItemIcon sx={{ color: 'white' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
          <ListItem 
            button 
            onClick={handleLogout}
            sx={{
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
              }
            }}
          >
            <ListItemIcon sx={{ color: 'white' }}><Logout /></ListItemIcon>
            <ListItemText primary="Cerrar sesión" />
          </ListItem>
        </List>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default DashboardLayout;