import React, { useState } from 'react';
import { Container, Box, Typography, Tabs, Tab } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import AlumnosReportes from '../../components/docente/AlumnosReportes';
import Estadisticas from '../../components/docente/Estadisticas';
import AnalisisCuatrimestral from '../../components/docente/AnalisisCuatrimestral';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);

  if (!user) {
    return <Typography>Debes iniciar sesión para ver esta página</Typography>;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Panel Docente
        </Typography>

        <Typography variant="subtitle1" gutterBottom>
          Bienvenido, {user.nombre}
        </Typography>

        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)} sx={{ mb: 3 }}>
          <Tab label="Alumnos y Reportes" />
          <Tab label="Estadísticas" />
          <Tab label="Análisis Cuatrimestral" />
        </Tabs>

        {tabValue === 0 && <AlumnosReportes />}
        {tabValue === 1 && <Estadisticas />}
        {tabValue === 2 && <AnalisisCuatrimestral />}
      </Box>
    </Container>
  );
};

export default TeachDashboard;
