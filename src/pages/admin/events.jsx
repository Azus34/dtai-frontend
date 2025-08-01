import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/apiService';
import { 
  Box, Button, Container, Typography, 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton,
  CircularProgress, Alert
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await api.get('/events');
        let eventsData = Array.isArray(response.data) ? response.data : [response.data];
        setEvents(eventsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError(
          err.response?.status === 404
            ? 'No se encontró la ruta /events en el backend. Verifica que el backend esté corriendo y la ruta exista.'
            : (err.response?.data?.error || 'Error al cargar eventos')
        );
      } finally {
        setLoading(false);
      }
    };
    
    fetchEvents();
  }, []);

  const handleCreateEvent = () => navigate('/admin/events/new');

  const handleEditEvent = (eventId) => navigate(`/admin/events/edit/${eventId}`);

  const handleDeleteEvent = async (eventId) => {
    try {
      await api.delete(`/events/${eventId}`);
      setEvents(prevEvents => prevEvents.filter(e => e.id !== eventId));
    } catch (err) {
      console.error('Error deleting event:', err);
      setError('Error al eliminar evento');
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Gestión de Eventos
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Button 
            variant="contained" 
            startIcon={<Add />} 
            onClick={handleCreateEvent}
            sx={{ mb: 2 }}
          >
            Crear Evento
          </Button>
          
          {loading && <CircularProgress />}
          {error && <Alert severity="error">{error}</Alert>}
          
          {events.length === 0 && !loading ? (
            <Alert severity="info">No hay eventos registrados</Alert>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Título</TableCell>
                    <TableCell>Descripción</TableCell>
                    <TableCell>Fecha</TableCell>
                    <TableCell>Imagen</TableCell>
                    <TableCell>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {events.map(event => (
                    <TableRow key={event.id}>
                      <TableCell>{event.id}</TableCell>
                      <TableCell>{event.title}</TableCell>
                      <TableCell>{event.description}</TableCell>
                      <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {event.image_url && <img src={event.image_url} alt={event.title} style={{ width: '50px' }} />}
                      </TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditEvent(event.id)}>
                          <Edit />
                        </IconButton>
                        <IconButton onClick={() => {
                            if (window.confirm('¿Seguro que deseas eliminar este evento?')) {
                                handleDeleteEvent(event.id);
                            }
                        }}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default Events;