import React, { useState, useEffect } from 'react';
import { Grid, Paper, Typography, Box, CircularProgress } from '@mui/material';
import { Bar, Pie, Line } from 'react-chartjs-2';
import 'chart.js/auto';
import dayjs from 'dayjs';
import apiService from '../../api/apiService';

const Estadisticas = () => {
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReportes = async () => {
      try {
        setLoading(true);
        const response = await apiService.get('/docente/reportes');
        setReportes(response.data || []);
        setLoading(false);
      } catch (err) {
        console.error('Error al cargar reportes:', err);
        setError('Error al cargar los datos de reportes');
        setLoading(false);
      }
    };

    fetchReportes();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 2 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  // Datos para gráfica de tipo de reportes
  const tipoCount = reportes.reduce((acc, r) => {
    acc[r.tipo] = (acc[r.tipo] || 0) + 1;
    return acc;
  }, { rendimiento: 0, asistencia: 0, conducta: 0, riesgo: 0, reprobado: 0 });

  const pieData = {
    labels: Object.keys(tipoCount).map(t => t.charAt(0).toUpperCase() + t.slice(1)),
    datasets: [{
      data: Object.values(tipoCount),
      backgroundColor: ['#4caf50', '#ff9800', '#f44336', '#2196f3', '#9c27b0', '#607d8b']
    }]
  };

  // Datos para gráfica de reportes por periodo
  const periodos = reportes.reduce((acc, r) => {
    const periodo = dayjs(r.fecha).format('YYYY-MM');
    acc[periodo] = (acc[periodo] || 0) + 1;
    return acc;
  }, {});

  const barData = {
    labels: Object.keys(periodos).sort(),
    datasets: [{
      label: 'Reportes por mes',
      data: Object.keys(periodos).sort().map(k => periodos[k]),
      backgroundColor: '#2196f3'
    }]
  };

  // Datos para gráfica de tendencia por tipo
  const lineLabels = [...new Set(reportes.map(r => dayjs(r.fecha).format('YYYY-MM')))].sort();
  const tipos = ['rendimiento', 'asistencia', 'conducta', 'riesgo', 'reprobado'];

  const lineData = {
    labels: lineLabels,
    datasets: tipos.map(tipo => ({
      label: tipo.charAt(0).toUpperCase() + tipo.slice(1),
      data: lineLabels.map(label =>
        reportes.filter(r => 
          dayjs(r.fecha).format('YYYY-MM') === label && r.tipo === tipo
        ).length
      ),
      borderColor:
        tipo === 'rendimiento' ? '#2196f3' :
        tipo === 'asistencia' ? '#9c27b0' :
        tipo === 'conducta' ? '#607d8b' :
        tipo === 'riesgo' ? '#ff9800' :
        '#f44336',
      fill: false,
      tension: 0.3
    }))
  };

  // Datos para gráfica de gravedad
  const gravedadCount = reportes.reduce((acc, r) => {
    acc[r.gravedad] = (acc[r.gravedad] || 0) + 1;
    return acc;
  }, { leve: 0, moderado: 0, grave: 0 });

  const gravedadPieData = {
    labels: Object.keys(gravedadCount).map(g => g.charAt(0).toUpperCase() + g.slice(1)),
    datasets: [{
      data: Object.values(gravedadCount),
      backgroundColor: ['#4caf50', '#ff9800', '#f44336']
    }]
  };

  return (
    <Box>
      <Typography variant="h5" component="h2" gutterBottom>
        Estadísticas de Reportes
      </Typography>

      <Grid container spacing={3}>
        {/* Gráfica de Tipo de Reportes */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Reportes por Tipo
            </Typography>
            <Box sx={{ height: 300 }}>
              <Pie data={pieData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right' } } }} />
            </Box>
          </Paper>
        </Grid>

        {/* Gráfica de Gravedad */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Reportes por Gravedad
            </Typography>
            <Box sx={{ height: 300 }}>
              <Pie 
                data={gravedadPieData} 
                options={{ 
                  maintainAspectRatio: false, 
                  plugins: { 
                    legend: { position: 'right' } 
                  } 
                }} 
              />
            </Box>
          </Paper>
        </Grid>

        {/* Gráfica de Reportes por Periodo */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Reportes por Mes
            </Typography>
            <Box sx={{ height: 300 }}>
              <Bar 
                data={barData} 
                options={{ 
                  maintainAspectRatio: false,
                  scales: {
                    x: { title: { display: true, text: 'Mes' } },
                    y: { title: { display: true, text: 'Cantidad de Reportes' } }
                  }
                }} 
              />
            </Box>
          </Paper>
        </Grid>

        {/* Gráfica de Tendencia por Tipo */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Tendencia por Tipo de Reporte
            </Typography>
            <Box sx={{ height: 300 }}>
              <Line 
                data={lineData} 
                options={{ 
                  maintainAspectRatio: false,
                  scales: {
                    x: { title: { display: true, text: 'Mes' } },
                    y: { title: { display: true, text: 'Cantidad de Reportes' } }
                  }
                }} 
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Estadisticas;
