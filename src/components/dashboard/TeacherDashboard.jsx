// frontend/src/components/dashboard/TeacherDashboard.jsx
import { Typography, Box, Container, Button } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Panel Docente
        </Typography>
        <Typography variant="subtitle1">
          Bienvenido, {user?.nombre}
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Typography paragraph>
            Aquí puedes generar y consultar reportes académicos.
          </Typography>
        </Box>
      </Box>
    </Container>
  );
};

export default TeacherDashboard;