import { useState, useEffect, useRef } from 'react';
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
  FormControl,
  InputLabel,
  CircularProgress,
  Alert,
  Select,
  Modal,
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import api from '../api/apiService';

const NoticiasPage = () => {
  const [noticias, setNoticias] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalNoticia, setModalNoticia] = useState(null);
  const [modalCounter, setModalCounter] = useState(0);
  const [viewRegistered, setViewRegistered] = useState(false);
  const viewTimeoutRef = useRef(null);
  const modalTimerRef = useRef(null);

  // Fetch news from API
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await api.get('/news');
        console.log('API response for news:', response.data); // Debug log
        const newsData = Array.isArray(response.data) ? response.data : [];
        // Format date and add destacada: false
        const formattedNews = newsData.map((noticia) => ({
          ...noticia,
          fecha: new Date(noticia.date).toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
          }),
          destacada: false, // Since news table doesn't have destacada
        }));
        setNoticias(formattedNews);
      } catch (err) {
        console.error('Error fetching news:', err);
        setError(err.response?.data?.error || 'Error al cargar noticias');
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // Extract unique years from noticias
  const years = ['all', ...new Set(noticias.map((noticia) => noticia.fecha.split('/')[2]))].sort();

  // Filter noticias based on search term and selected year
  const filteredNoticias = noticias.filter((noticia) => {
    const matchesSearch =
      noticia.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      noticia.description.toLowerCase().includes(searchTerm.toLowerCase());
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

  // Abrir modal y resetear contador
  const handleOpenModal = (noticia) => {
    setModalNoticia(noticia);
    setModalOpen(true);
    setModalCounter(0);
    setViewRegistered(false);
  };

  // Cerrar modal y limpiar timer
  const handleCloseModal = () => {
    setModalOpen(false);
    setModalNoticia(null);
    setModalCounter(0);
    setViewRegistered(false);
    clearInterval(modalTimerRef.current);
  };

  // Contador y registro de vista (solo una vez)
  useEffect(() => {
    if (modalOpen && modalNoticia) {
      let registered = false;
      modalTimerRef.current = setInterval(() => {
        setModalCounter((prev) => {
          const next = prev + 1;
          if (next === 15 && !registered) {
            api.post('/news/view', { newsId: modalNoticia.id });
            registered = true;
            setViewRegistered(true);
            console.log(`Vista registrada para noticia ${modalNoticia.id}`);
          }
          return next;
        });
      }, 1000);
      return () => clearInterval(modalTimerRef.current);
    }
  }, [modalOpen, modalNoticia]);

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
          {loading ? (
            <Box sx={{ width: '100%', textAlign: 'center', py: 4 }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Box sx={{ width: '100%', textAlign: 'center', py: 4 }}>
              <Alert severity="error">{error}</Alert>
            </Box>
          ) : filteredNoticias.length > 0 ? (
            filteredNoticias.map((noticia, index) => (
              <Grid item xs={12} sm={6} md={4} key={noticia.id || index}>
                <Card
                  sx={{
                    height: 370,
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
                  {/* Imagen de la noticia */}
                  <Box
                    sx={{
                      position: 'relative',
                      height: 150,
                      background: `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${noticia.image_url || 'https://via.placeholder.com/400x150?text=Sin+Imagen'})`,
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
                        fontSize: '1.1rem',
                        lineHeight: 1.3,
                        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                        width: '100%',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {noticia.title}
                    </Typography>
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: 2, pt: 1.5, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <CalendarTodayIcon
                        sx={{ fontSize: 16, mr: 0.75, color: '#6b7280' }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#6b7280',
                          fontSize: '0.85rem',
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
                        fontSize: '0.95rem',
                        lineHeight: 1.5,
                        textAlign: 'justify',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 4,
                        WebkitBoxOrient: 'vertical',
                        minHeight: '4.5em',
                        maxHeight: '6em',
                      }}
                    >
                      {noticia.description}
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
                            fontSize: '0.75rem',
                            px: 0.75,
                            '&:hover': { bgcolor: '#004040' },
                          }}
                        />
                      </Box>
                    )}
                  </CardContent>
                  <CardActions sx={{ p: 1.5, pt: 0, justifyContent: 'flex-end' }}>
                    <Button
                      size="small"
                      variant="outlined"
                      sx={{
                        textTransform: 'none',
                        borderColor: '#005B4F',
                        color: '#005B4F',
                        fontWeight: 500,
                        borderRadius: '6px',
                        px: 1.5,
                        fontSize: '0.8rem',
                        '&:hover': {
                          bgcolor: '#005B4F',
                          color: '#ffffff',
                          borderColor: '#005B4F',
                        },
                      }}
                      onClick={() => handleOpenModal(noticia)}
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
      {/* Modal para noticia */}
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
          {modalNoticia && (
            <>
              {/* Imagen de la noticia */}
              <Box sx={{
                mb: 2,
                width: '100%',
                height: 180,
                background: `url(${modalNoticia.image_url || 'https://via.placeholder.com/400x150?text=Sin+Imagen'}) center/cover no-repeat`,
                borderRadius: 2,
              }} />
              <Typography variant="h6" sx={{ mb: 2 }}>
                {modalNoticia.title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {modalNoticia.description}
              </Typography>
              <Typography variant="caption" sx={{ color: 'gray' }}>
                {modalNoticia.fecha}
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
    </Box>
    </Box>
  );
}
export default NoticiasPage;