import React from 'react';
import { Grid, Paper, FormControl, InputLabel, Select, MenuItem } from '@mui/material';

const ReportesFilters = ({ filters, periodosDisponibles, materias, docentes, grupos, handleFilterChange }) => {
  return (
    <Paper sx={{ p: 3, mb: 3, backgroundColor: '#f5f5f5' }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Periodo escolar</InputLabel>
            <Select
              value={filters.periodo}
              label="Periodo escolar"
              onChange={(e) => handleFilterChange('periodo', e.target.value)}
            >
              <MenuItem value="todos">Todos los periodos</MenuItem>
              {periodosDisponibles.map(periodo => (
                <MenuItem key={periodo} value={periodo}>
                  {periodo}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Materia</InputLabel>
            <Select
              value={filters.materia}
              label="Materia"
              onChange={(e) => handleFilterChange('materia', e.target.value)}
            >
              <MenuItem value="todos">Todas las materias</MenuItem>
              {materias.map(materia => (
                <MenuItem key={materia.id} value={materia.id}>
                  {materia.nombre}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Docente</InputLabel>
            <Select
              value={filters.docente}
              label="Docente"
              onChange={(e) => handleFilterChange('docente', e.target.value)}
            >
              <MenuItem value="todos">Todos los docentes</MenuItem>
              {docentes.map(docente => (
                <MenuItem key={docente.id} value={docente.id}>
                  {docente.nombre}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <InputLabel>Grupo</InputLabel>
            <Select
              value={filters.grupo}
              label="Grupo"
              onChange={(e) => handleFilterChange('grupo', e.target.value)}
            >
              <MenuItem value="todos">Todos los grupos</MenuItem>
              {grupos.map(grupo => (
                <MenuItem key={grupo.id} value={grupo.id}>
                  {grupo.nombre}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default ReportesFilters;
