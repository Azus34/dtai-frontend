import React from 'react';
import { Box, Chip } from '@mui/material';

const ReportesSummary = ({ filteredCalificaciones }) => {
  const aprobados = filteredCalificaciones.filter(c => c.estatus === 'aprobado').length;
  const reprobados = filteredCalificaciones.filter(c => c.estatus === 'reprobado').length;
  const porcentajeAprobacion = filteredCalificaciones.length > 0 ? 
    Math.round(aprobados / filteredCalificaciones.length * 100) : 0;

  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
      <Chip 
        label={`Total calificaciones: ${filteredCalificaciones.length}`} 
        color="primary" 
        variant="outlined" 
      />
      <Chip 
        label={`Aprobados: ${aprobados}`} 
        color="success" 
        variant="outlined" 
      />
      <Chip 
        label={`Reprobados: ${reprobados}`} 
        color="error" 
        variant="outlined" 
      />
      <Chip 
        label={`Porcentaje aprobación: ${porcentajeAprobacion}%`} 
        color="info" 
        variant="outlined" 
      />
    </Box>
  );
};

export default ReportesSummary;
