import React, { useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Divider,
  Chip,
  Paper,
  Badge,
  styled
} from '@mui/material';
import {
  CalendarMonth,
  Schedule,
  LocationOn
} from '@mui/icons-material';
import { DateCalendar } from '@mui/x-date-pickers';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import dayjs from 'dayjs';
import 'dayjs/locale/es'; // 🧠 Localización español
dayjs.locale('es');       // 🌎 Aplica localización global

// Datos de ejemplo
const eventos = [
  {
    id: 1,
    titulo: 'Expo DTAI 2025',
    fecha: '2025-07-15',
    hora: '10:00 - 14:00',
    descripcion: 'Muestra de proyectos estudiantiles de la división',
    lugar: 'Auditorio Principal',
    tipo: 'Exposición'
  },
  {
    id: 2,
    titulo: 'Conferencia de IA',
    fecha: '2025-07-22',
    hora: '16:00 - 18:00',
    descripcion: 'Ponencias con expertos en inteligencia artificial',
    lugar: 'Sala de Conferencias',
    tipo: 'Conferencia'
  }
];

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
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);

  const eventosDelDia = fechaSeleccionada
    ? eventos.filter(
        e => e.fecha === fechaSeleccionada.format('YYYY-MM-DD')
      )
    : eventos;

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

          {eventosDelDia.length > 0 ? (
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
    </div>
  );
};

export default EventosPage;
