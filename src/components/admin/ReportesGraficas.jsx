import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ScatterChart, Scatter
} from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const ReportesGraficas = ({ 
  suspensosPorMateria, 
  datosGraficaDocentes, 
  distribucionCalificaciones,
  dispersionCalificaciones
}) => {
  return (
    <Grid container spacing={3}>
      {/* Gráfica 1: Materias con más reprobados */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '100%' }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32' }}>
            Materias con más reprobados
          </Typography>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={suspensosPorMateria}
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="materia" type="category" width={150} />
              <Tooltip 
                formatter={(value, name) => 
                  name === 'porcentaje' ? [`${value}%`, 'Porcentaje reprobados'] : 
                  [value, name === 'suspensos' ? 'Reprobados' : 'Total calificaciones']
                }
              />
              <Legend />
              <Bar dataKey="suspensos" name="Reprobados" fill="#f44336" />
              <Bar dataKey="total" name="Total calificaciones" fill="#2196f3" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Gráfica 2: Desempeño de docentes */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '100%' }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32' }}>
            Desempeño Docente: Aprobados vs. Reprobados
          </Typography>
          {datosGraficaDocentes.length > 0 ? (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={datosGraficaDocentes}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 150, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis 
                  dataKey="docente" 
                  type="category" 
                  width={140}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip 
                  formatter={(value, name) => {
                    if (name === 'porcentajeAprobados') {
                      return [`${value}%`, 'Porcentaje Aprobados'];
                    }
                    return [value, name === 'aprobados' ? 'Aprobados' : 'Reprobados'];
                  }}
                  labelFormatter={(value) => `Docente: ${value}`}
                />
                <Legend />
                <Bar 
                  dataKey="aprobados" 
                  name="Aprobados" 
                  fill="#4CAF50" 
                  stackId="a"
                />
                <Bar 
                  dataKey="suspensos" 
                  name="Reprobados" 
                  fill="#F44336" 
                  stackId="a"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <Typography variant="body1" color="text.secondary">
              No hay datos disponibles para los filtros seleccionados.
            </Typography>
          )}
        </Paper>
      </Grid>

      {/* Gráfica 3: Distribución de calificaciones */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '100%' }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32' }}>
            Distribución de calificaciones
          </Typography>
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={[
                  { name: '0-59', value: distribucionCalificaciones[0] },
                  { name: '60-69', value: distribucionCalificaciones[1] },
                  { name: '70-79', value: distribucionCalificaciones[2] },
                  { name: '80-89', value: distribucionCalificaciones[3] },
                  { name: '90-100', value: distribucionCalificaciones[4] }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
              >
                {distribucionCalificaciones.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value) => [value, 'Estudiantes']}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>

      {/* Gráfica 4: Dispersión de calificaciones */}
      <Grid item xs={12} md={6}>
        <Paper sx={{ p: 2, height: '100%' }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#2E7D32' }}>
            Dispersión de calificaciones por materia
          </Typography>
          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart
              margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
            >
              <CartesianGrid />
              <XAxis type="category" dataKey="materia" name="Materia" />
              <YAxis type="number" dataKey="calificacion" name="Calificación" domain={[0, 100]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Legend />
              <Scatter name="Calificaciones" data={dispersionCalificaciones} fill="#8884d8">
                {dispersionCalificaciones.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.calificacion < 80 ? '#f44336' : '#4caf50'} 
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default ReportesGraficas;
