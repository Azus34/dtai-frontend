import { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Grid, CircularProgress, Alert, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Bar, Scatter } from 'react-chartjs-2';
import 'chart.js/auto';
import 'chartjs-adapter-date-fns';
import api from '../../api/apiService';

function getMonth(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const ActividadAdminPage = () => {
  const [newsStats, setNewsStats] = useState([]);
  const [eventStats, setEventStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [months, setMonths] = useState([]);
  const [newsViewsRaw, setNewsViewsRaw] = useState([]);
  const [eventViewsRaw, setEventViewsRaw] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError(null);
      try {
        const newsRes = await api.get('/news/views-stats');
        const eventRes = await api.get('/events/views-stats');
        const newsArr = Array.isArray(newsRes.data) ? newsRes.data : [];
        const eventArr = Array.isArray(eventRes.data) ? eventRes.data : [];
        setNewsStats(newsArr);
        setEventStats(eventArr);

        // Extraer meses únicos de ambas fuentes
        const newsMonths = newsArr.map(n => getMonth(n.date));
        const eventMonths = eventArr.map(e => getMonth(e.date));
        const allMonths = Array.from(new Set([...newsMonths, ...eventMonths])).sort();
        setMonths(['all', ...allMonths]);

        // Obtener vistas crudas para dispersión
        const newsViewsRes = await api.get('/news/views-raw');
        const eventViewsRes = await api.get('/events/views-raw');
        setNewsViewsRaw(Array.isArray(newsViewsRes.data) ? newsViewsRes.data : []);
        setEventViewsRaw(Array.isArray(eventViewsRes.data) ? eventViewsRes.data : []);
      } catch (err) {
        setError('No se pudo cargar la actividad. Verifica la conexión o los datos.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Filtrar por mes seleccionado
  const filteredNews = selectedMonth === 'all'
    ? newsStats
    : newsStats.filter(n => getMonth(n.date) === selectedMonth);

  const filteredEvents = selectedMonth === 'all'
    ? eventStats
    : eventStats.filter(e => getMonth(e.date) === selectedMonth);

  // Agrupa vistas por fecha para dispersión
  function groupViewsByDate(views, key) {
    // Agrupa por fecha (YYYY-MM-DD)
    const counts = {};
    views.forEach(v => {
      const date = new Date(v.viewed_at);
      const day = date.toISOString().split('T')[0];
      counts[day] = (counts[day] || 0) + 1;
    });
    // Devuelve array para scatter: { x: fecha, y: cantidad }
    return Object.entries(counts).map(([day, count]) => ({
      x: day,
      y: count
    }));
  }

  // Datos para gráfica de dispersión de vistas de noticias
  const newsScatterData = {
    datasets: [{
      label: 'Vistas de Noticias por día',
      data: groupViewsByDate(newsViewsRaw, 'news_id'),
      backgroundColor: '#4caf50',
      pointRadius: 6,
    }]
  };

  // Datos para gráfica de dispersión de vistas de eventos
  const eventScatterData = {
    datasets: [{
      label: 'Vistas de Eventos por día',
      data: groupViewsByDate(eventViewsRaw, 'event_id'),
      backgroundColor: '#2196f3',
      pointRadius: 6,
    }]
  };

  const newsBarData = {
    labels: filteredNews.map(n => n.title),
    datasets: [{
      label: 'Vistas de Noticias',
      data: filteredNews.map(n => n.views),
      backgroundColor: '#4caf50'
    }]
  };

  const eventBarData = {
    labels: filteredEvents.map(e => e.title),
    datasets: [{
      label: 'Vistas de Eventos',
      data: filteredEvents.map(e => e.views),
      backgroundColor: '#2196f3'
    }]
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" gutterBottom>
          Analizador de Actividad Pública
        </Typography>
        <Box sx={{ mb: 3, maxWidth: 300 }}>
          <FormControl fullWidth>
            <InputLabel>Mes</InputLabel>
            <Select
              value={selectedMonth}
              label="Mes"
              onChange={e => setSelectedMonth(e.target.value)}
            >
              {months.map(m => (
                <MenuItem key={m} value={m}>
                  {m === 'all' ? 'Todos los meses' : m}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        {loading ? (
          <Box sx={{ textAlign: 'center', py: 6 }}>
            <CircularProgress />
            <Typography sx={{ mt: 2 }}>Cargando actividad...</Typography>
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ my: 4 }}>{error}</Alert>
        ) : (
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, minHeight: 400, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom>
                  Vistas por Noticia
                </Typography>
                <Box sx={{ flex: 1, minHeight: 300, maxHeight: 350, overflowY: 'auto' }}>
                  {filteredNews.length === 0 ? (
                    <Alert severity="info">No hay datos de noticias.</Alert>
                  ) : (
                    <Bar data={newsBarData} options={{ maintainAspectRatio: false, responsive: true }} />
                  )}
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, minHeight: 400, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom>
                  Vistas por Evento
                </Typography>
                <Box sx={{ flex: 1, minHeight: 300, maxHeight: 350, overflowY: 'auto' }}>
                  {filteredEvents.length === 0 ? (
                    <Alert severity="info">No hay datos de eventos.</Alert>
                  ) : (
                    <Bar data={eventBarData} options={{ maintainAspectRatio: false, responsive: true }} />
                  )}
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, minHeight: 400, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom>
                  Dispersión de vistas de Noticias (por día)
                </Typography>
                <Box sx={{ flex: 1, minHeight: 300, maxHeight: 350, overflowY: 'auto' }}>
                  {newsViewsRaw.length === 0 ? (
                    <Alert severity="info">No hay datos de dispersión de noticias.</Alert>
                  ) : (
                    <Scatter
                      data={newsScatterData}
                      options={{
                        scales: {
                          x: {
                            type: 'time',
                            time: { unit: 'day' },
                            title: { display: true, text: 'Fecha de vista' }
                          },
                          y: {
                            title: { display: true, text: 'Cantidad de vistas' },
                            beginAtZero: true,
                            ticks: { stepSize: 1 }
                          }
                        },
                        plugins: {
                          legend: { display: true }
                        },
                        maintainAspectRatio: false,
                        responsive: true
                      }}
                    />
                  )}
                </Box>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, minHeight: 400, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" gutterBottom>
                  Dispersión de vistas de Eventos (por día)
                </Typography>
                <Box sx={{ flex: 1, minHeight: 300, maxHeight: 350, overflowY: 'auto' }}>
                  {eventViewsRaw.length === 0 ? (
                    <Alert severity="info">No hay datos de dispersión de eventos.</Alert>
                  ) : (
                    <Scatter
                      data={eventScatterData}
                      options={{
                        scales: {
                          x: {
                            type: 'time',
                            time: { unit: 'day' },
                            title: { display: true, text: 'Fecha de vista' }
                          },
                          y: {
                            title: { display: true, text: 'Cantidad de vistas' },
                            beginAtZero: true,
                            ticks: { stepSize: 1 }
                          }
                        },
                        plugins: {
                          legend: { display: true }
                        },
                        maintainAspectRatio: false,
                        responsive: true
                      }}
                    />
                  )}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Box>
    </Container>
  );
};

export default ActividadAdminPage;