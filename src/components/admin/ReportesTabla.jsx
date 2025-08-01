import React from 'react';
import { 
  Paper, Typography, TableContainer, Table, 
  TableBody, TableCell, TableHead, TableRow, Chip
} from '@mui/material';

const ReportesTabla = ({ 
  filteredCalificaciones, 
  alumnos, 
  materias, 
  docentes, 
  grupos 
}) => {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32' }}>
        Calificaciones filtradas ({filteredCalificaciones.length})
      </Typography>
      <TableContainer sx={{ maxHeight: 600 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: '#e8f5e9' }}>
              <TableCell>Alumno</TableCell>
              <TableCell>Matrícula</TableCell>
              <TableCell>Materia</TableCell>
              <TableCell>Docente</TableCell>
              <TableCell>Grupo</TableCell>
              <TableCell>Calificación</TableCell>
              <TableCell>Estatus</TableCell>
              <TableCell>Período</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCalificaciones.map((cal, index) => {
              const alumno = alumnos.find(a => a.id === cal.alumno_id);
              const grupo = alumno ? grupos.find(g => g.id === alumno.grupo_id) : null;
              return (
                <TableRow 
                  key={`${cal.alumno_id}-${cal.materia_id}-${cal.periodo}-${index}`}
                  sx={{ 
                    backgroundColor: cal.estatus === 'reprobado' ? '#ffebee' : 'inherit',
                    '&:hover': { backgroundColor: '#f5f5f5' }
                  }}
                >
                  <TableCell>{alumno?.nombre || 'N/A'}</TableCell>
                  <TableCell>{alumno?.matricula || 'N/A'}</TableCell>
                  <TableCell>{materias.find(m => m.id === cal.materia_id)?.nombre || 'N/A'}</TableCell>
                  <TableCell>{docentes.find(d => d.id === cal.docente_id)?.nombre || 'N/A'}</TableCell>
                  <TableCell>{grupo?.nombre || 'N/A'}</TableCell>
                  <TableCell>
                    <Chip 
                      label={cal.calificacion} 
                      color={cal.estatus === 'aprobado' ? 'success' : cal.estatus === 'reprobado' ? 'error' : 'warning'} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>
                    {cal.estatus.charAt(0).toUpperCase() + cal.estatus.slice(1)}
                  </TableCell>
                  <TableCell>{cal.periodo}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default ReportesTabla;
