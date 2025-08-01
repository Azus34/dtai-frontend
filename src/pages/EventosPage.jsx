import { useState, useEffect, useRef } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  Paper,
  Badge,
  styled,
  Button
} from '@mui/material';
import {
  CalendarMonth,
  Schedule,
  LocationOn
} from '@mui/icons-material';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';

import api from '../api/apiService'; 

dayjs.locale('es');


const StyledCalendar = styled(DateCalendar)(({ theme }) => ({
  width: '100%',
  '& .MuiPickersCalendarHeader-root': {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(2)
  },
  '& .MuiPickersDay-root': {
    margin: '2px',
    width: '32px',
    height: '32px'
  },
  '& .Mui-selected': {
    backgroundColor: theme.palette.primary.main + '!important',
    color: theme.palette.primary.contrastText + '!important'
  },
  '& .MuiPickersDay-today': {
    border: `1px solid ${theme.palette.primary.main} !important`
  }
}));

const EventosPage = () => {
  const [eventos, setEventos] = useState([]);
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEvento, setModalEvento] = useState(null);
  const [modalCounter, setModalCounter] = useState(0);
  const [viewRegistered, setViewRegistered] = useState(false);
  const viewTimeoutRef = useRef(null);
  const modalTimerRef = useRef(null);

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await api.get('/events');
        console.log('API response for events:', response.data); // Debug log
        const eventsData = Array.isArray(response.data) ? response.data : [];
        // Format data and mock missing fields
        const formattedEvents = eventsData.map((evento) => ({
          id: evento.id,
          titulo: evento.title,
          fecha: dayjs(evento.date).format('YYYY-MM-DD'),
          hora: 'TBD', // Mocked since not in DB
          descripcion: evento.description,
          lugar: 'Lugar por confirmar', // Mocked since not in DB
          tipo: 'Evento', // Mocked since not in DB
          image_url: evento.image_url // <-- Añade la imagen
        }));
        setEventos(formattedEvents);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError(err.response?.data?.error || 'Error al cargar eventos');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const eventosDelDia = fechaSeleccionada
    ? eventos.filter(
        e => e.fecha === fechaSeleccionada.format('YYYY-MM-DD')
      )
    : eventos;

  // Registrar vista de evento después de 30 segundos
  useEffect(() => {
    if (eventosDelDia.length === 1) {
      const eventoId = eventosDelDia[0].id;
      viewTimeoutRef.current = setTimeout(() => {
        api.post('/events/view', { eventId: eventoId });
      }, 30000);
      return () => clearTimeout(viewTimeoutRef.current);
    }
  }, [eventosDelDia]);

  // Abrir modal y resetear contador
  const handleOpenModal = (evento) => {
    setModalEvento(evento);
    setModalOpen(true);
    setModalCounter(0);
    setViewRegistered(false);
  };

  // Cerrar modal y limpiar timer
  const handleCloseModal = () => {
    setModalOpen(false);
    setModalEvento(null);
    setModalCounter(0);
    setViewRegistered(false);
    clearInterval(modalTimerRef.current);
  };

  // Contador y registro de vista (solo una vez)
  useEffect(() => {
    if (modalOpen && modalEvento) {
      let registered = false;
      modalTimerRef.current = setInterval(() => {
        setModalCounter((prev) => {
          const next = prev + 1;
          if (next === 15 && !registered) {
            api.post('/events/view', { eventId: modalEvento.id });
            registered = true;
            setViewRegistered(true);
            console.log(`Vista registrada para evento ${modalEvento.id}`);
          }
          return next;
        });
      }, 1000);
      return () => clearInterval(modalTimerRef.current);
    }
  }, [modalOpen, modalEvento, viewRegistered]);

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ display: 'flex', alignItems: 'center' }}
      >
        <CalendarMonth color="primary" sx={{ fontSize: '2rem', mr: 1.5 }} />
        Calendario de Eventos
      </Typography>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={3}>
        {/* Calendario */}
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
            <CardContent>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <StyledCalendar
                  value={fechaSeleccionada}
                  onChange={(newValue) => setFechaSeleccionada(newValue)}
                  renderDay={(day, _value, DayComponentProps) => {
                    const formatted = day.format('YYYY-MM-DD');
                    const hasEvent = eventos.some(e => e.fecha === formatted);

                    return (
                      <Badge
                        key={day.toString()}
                        overlap="circular"
                        variant="dot"
                        color="primary"
                        invisible={!hasEvent}
                        anchorOrigin={{
                          vertical: 'top',
                          horizontal: 'right'
                        }}
                      >
                        <PickersDay {...DayComponentProps} />
                      </Badge>
                    );
                  }}
                />
              </LocalizationProvider>
            </CardContent>
          </Card>
        </Grid>

        {/* Eventos */}
        <Grid item xs={12} md={8}>
          <Typography variant="h5" gutterBottom>
            {fechaSeleccionada
              ? `Eventos del ${fechaSeleccionada.format('dddd, D [de] MMMM')}`
              : 'Próximos Eventos'}
          </Typography>

          {loading ? (
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                Cargando eventos...
              </Typography>
            </Paper>
          ) : error ? (
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body1" color="error">
                {error}
              </Typography>
            </Paper>
          ) : eventosDelDia.length > 0 ? (
            <Grid container spacing={2}>
              {eventosDelDia.map((evento) => (
                <Grid item xs={12} key={evento.id}>
                  <Card
                    sx={{
                      borderRadius: 2,
                      boxShadow: 2,
                      transition: 'all 0.3s',
                      '&:hover': {
                        boxShadow: 4,
                        transform: 'translateY(-2px)'
                      }
                    }}
                  >
                    {/* Imagen del evento */}
                    <Box
                      sx={{
                        position: 'relative',
                        height: { xs: 120, sm: 150 },
                        background: `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${evento.image_url || 'https://via.placeholder.com/400x150?text=Sin+Imagen'})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        display: 'flex',
                        alignItems: 'flex-end',
                        p: 1.5,
                        borderTopLeftRadius: 8,
                        borderTopRightRadius: 8,
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          color: '#ffffff',
                          fontWeight: 600,
                          fontSize: { xs: '1rem', sm: '1.2rem' },
                          lineHeight: 1.3,
                          textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                        }}
                      >
                        {evento.titulo}
                      </Typography>
                    </Box>
                    <CardContent>
                      <Grid container spacing={1}>
                        <Grid item xs={12} sm={9}>
                          <Typography variant="h6" component="div">
                            {evento.titulo}
                          </Typography>
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={3}
                          sx={{ textAlign: { xs: 'left', sm: 'right' } }}
                        >
                          <Chip
                            label={evento.tipo}
                            color="primary"
                            size="small"
                            sx={{ fontWeight: 'bold' }}
                          />
                        </Grid>
                      </Grid>

                      <Grid container spacing={2} sx={{ mt: 1, mb: 1 }}>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          sx={{ display: 'flex', alignItems: 'center' }}
                        >
                          <CalendarMonth
                            color="action"
                            sx={{ mr: 1, fontSize: '1rem' }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            {dayjs(evento.fecha).format('dddd, D [de] MMMM')}
                          </Typography>
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          sx={{ display: 'flex', alignItems: 'center' }}
                        >
                          <Schedule
                            color="action"
                            sx={{ mr: 1, fontSize: '1rem' }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            {evento.hora}
                          </Typography>
                        </Grid>
                        <Grid
                          item
                          xs={12}
                          sm={4}
                          sx={{ display: 'flex', alignItems: 'center' }}
                        >
                          <LocationOn
                            color="action"
                            sx={{ mr: 1, fontSize: '1rem' }}
                          />
                          <Typography variant="body2" color="text.secondary">
                            {evento.lugar}
                          </Typography>
                        </Grid>
                      </Grid>

                      <Typography variant="body1" sx={{ mt: 1.5 }}>
                        {evento.descripcion}
                      </Typography>

                      <Button
                        variant="outlined"
                        sx={{ mt: 2 }}
                        onClick={() => handleOpenModal(evento)}
                      >
                        Ver Más
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Paper elevation={3} sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                No hay eventos programados para esta fecha
              </Typography>
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* Modal para evento */}
      <Modal open={modalOpen} onClose={handleCloseModal}>
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: '#fff',
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
          minWidth: 320,
          maxWidth: 500,
          textAlign: 'center'
        }}>
          {modalEvento && (
            <>
              {/* Imagen del evento */}
              <Box sx={{
                mb: 2,
                width: '100%',
                height: 180,
                background: `url(${modalEvento.image_url || 'https://via.placeholder.com/400x150?text=Sin+Imagen'}) center/cover no-repeat`,
                borderRadius: 2,
              }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                {modalEvento.titulo}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {modalEvento.descripcion}
              </Typography>
              <Typography variant="caption" sx={{ color: 'gray' }}>
                {modalEvento.fecha}
              </Typography>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="primary">
                  {`Contador: ${modalCounter}s`}
                </Typography>
              </Box>
              <Button sx={{ mt: 3 }} variant="contained" onClick={handleCloseModal}>
                Cerrar
              </Button>
            </>
          )}
        </Box>
      </Modal>
    </div>
  );
};

export default EventosPage;