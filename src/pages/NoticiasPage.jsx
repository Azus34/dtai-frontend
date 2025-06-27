import React, { useState } from 'react';
import {
  Typography,
  Card,
  CardContent,
  CardActions,
  Grid,
  Divider,
  Box,
  Chip,
  Button,
  Drawer,
  IconButton,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

const noticias = [
  {
    titulo: 'Nueva carrera en Inteligencia Artificial',
    fecha: '01/06/2025',
    contenido:
      'La DTAI anuncia el lanzamiento de una nueva carrera enfocada en IA a partir del siguiente ciclo escolar.',
    destacada: true,
    imagen: 'https://via.placeholder.com/400x150?text=IA+Program',
  },
  {
    titulo: 'Seminario de Ciberseguridad 2025',
    fecha: '15/06/2025',
    contenido:
      'Únete a nuestro seminario anual sobre ciberseguridad, con expertos internacionales y talleres prácticos.',
    destacada: false,
    imagen: 'https://via.placeholder.com/400x150?text=Ciberseguridad',
  },
  {
    titulo: 'Colaboración con Empresas Tecnológicas',
    fecha: '10/06/2024',
    contenido:
      'La DTAI firma convenios con empresas líderes para prácticas profesionales y proyectos de investigación.',
    destacada: true,
    imagen: 'https://via.placeholder.com/400x150?text=Colaboración',
  },
];

const NoticiasPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Extract unique years from noticias
  const years = ['all', ...new Set(noticias.map((noticia) => noticia.fecha.split('/')[2]))].sort();

  // Filter noticias based on search term and selected year
  const filteredNoticias = noticias.filter((noticia) => {
    const matchesSearch =
      noticia.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      noticia.contenido.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear =
      selectedYear === 'all' || noticia.fecha.split('/')[2] === selectedYear;
    return matchesSearch && matchesYear;
  });

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleYearChange = (event) => {
    setSelectedYear(event.target.value);
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, pl: { xs: 1, sm: 2 } }}>
        <NotificationsIcon sx={{ fontSize: { xs: 24, sm: 32 }, mr: 1.5, color: '#005B4F' }} />
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontWeight: 700,
            color: '#005B4F',
            fontFamily: '"Roboto", sans-serif',
            fontSize: { xs: '1.6rem', sm: '2rem', md: '2.2rem' },
          }}
        >
          Últimas Noticias
        </Typography>
        <IconButton
          sx={{ ml: 2, display: { sm: 'none' } }}
          onClick={toggleDrawer}
          color="inherit"
        >
          <MenuIcon sx={{ color: '#005B4F' }} />
        </IconButton>
      </Box>

      <Divider sx={{ mb: 3, borderColor: '#d1d5db', borderWidth: '1px' }} />

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', sm: 'row' } }}>
        {/* Sidebar */}
        <Box
          sx={{
            width: { xs: '100%', sm: 250 },
            flexShrink: 0,
            display: { xs: 'none', sm: 'block' },
            bgcolor: '#ffffff',
            borderRadius: '12px',
            p: 2,
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, color: '#005B4F', fontWeight: 600 }}
          >
            Filtros
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Buscar noticias..."
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <SearchIcon sx={{ color: '#6b7280', mr: 1 }} />
              ),
            }}
            sx={{
              mb: 2,
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
                '& fieldset': { borderColor: '#d1d5db' },
                '&:hover fieldset': { borderColor: '#005B4F' },
              },
            }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel sx={{ color: '#6b7280' }}>Año</InputLabel>
            <Select
              value={selectedYear}
              onChange={handleYearChange}
              label="Año"
              sx={{
                borderRadius: '8px',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d1d5db' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#005B4F' },
              }}
            >
              {years.map((year) => (
                <MenuItem key={year} value={year}>
                  {year === 'all' ? 'Todos los años' : year}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Mobile Drawer */}
        <Drawer
          anchor="left"
          open={drawerOpen}
          onClose={toggleDrawer}
          sx={{ display: { xs: 'block', sm: 'none' } }}
        >
          <Box
            sx={{
              width: 250,
              p: 2,
              bgcolor: '#ffffff',
            }}
          >
            <Typography
              variant="h6"
              sx={{ mb: 2, color: '#005B4F', fontWeight: 600 }}
            >
              Filtros
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Buscar noticias..."
              value={searchTerm}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <SearchIcon sx={{ color: '#6b7280', mr: 1 }} />
                ),
              }}
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  '& fieldset': { borderColor: '#d1d5db' },
                  '&:hover fieldset': { borderColor: '#005B4F' },
                },
              }}
            />
            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel sx={{ color: '#6b7280' }}>Año</InputLabel>
              <Select
                value={selectedYear}
                onChange={handleYearChange}
                label="Año"
                sx={{
                  borderRadius: '8px',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: '#d1d5db' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#005B4F' },
                }}
              >
                {years.map((year) => (
                  <MenuItem key={year} value={year}>
                    {year === 'all' ? 'Todos los años' : year}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Drawer>

        {/* News Cards */}
        <Grid container spacing={{ xs: 2, sm: 2.5 }} alignItems="stretch">
          {filteredNoticias.length > 0 ? (
            filteredNoticias.map((noticia, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
                    bgcolor: '#ffffff',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    border: noticia.destacada
                      ? '2px solid #005B4F'
                      : '1px solid #e5e7eb',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: 'relative',
                      height: { xs: 120, sm: 150 },
                      background: `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${noticia.imagen})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      display: 'flex',
                      alignItems: 'flex-end',
                      p: 1.5,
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
                      {noticia.titulo}
                    </Typography>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 }, pt: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <CalendarTodayIcon
                        sx={{ fontSize: { xs: 14, sm: 16 }, mr: 0.75, color: '#6b7280' }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#6b7280',
                          fontSize: { xs: '0.8rem', sm: '0.85rem' },
                          fontWeight: 400,
                        }}
                      >
                        {noticia.fecha}
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#374151',
                        fontSize: { xs: '0.85rem', sm: '0.9rem' },
                        lineHeight: 1.5,
                        textAlign: 'justify',
                      }}
                    >
                      {noticia.contenido}
                    </Typography>
                    {noticia.destacada && (
                      <Box sx={{ mt: 1.5 }}>
                        <Chip
                          label="Destacada"
                          size="small"
                          sx={{
                            bgcolor: '#005B4F',
                            color: '#ffffff',
                            fontWeight: 500,
                            fontSize: { xs: '0.7rem', sm: '0.75rem' },
                            px: 0.75,
                            '&:hover': { bgcolor: '#004040' },
                          }}
                        />
                      </Box>
                    )}
                  </CardContent>
                  <CardActions sx={{ p: { xs: 1, sm: 1.5 }, pt: 0, justifyContent: 'flex-end' }}>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: '#005B4F',
                        color: '#005B4F',
                        fontWeight: 500,
                        borderRadius: '6px',
                        px: { xs: 1, sm: 1.5 },
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        '&:hover': {
                          bgcolor: '#005B4F',
                          color: '#ffffff',
                          borderColor: '#005B4F',
                        },
                      }}
                    >
                      Leer Más
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))
          ) : (
            <Box sx={{ width: '100%', textAlign: 'center', py: 4 }}>
              <Typography
                variant="h6"
                sx={{ color: '#6b7280', fontSize: { xs: '1rem', sm: '1.2rem' } }}
              >
                No se encontraron noticias que coincidan con los filtros.
              </Typography>
            </Box>
          )}
        </Grid>
      </Box>
    </Box>
  );
};

export default NoticiasPage;