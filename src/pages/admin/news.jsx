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

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await api.get('/news');
        let newsData = Array.isArray(response.data) ? response.data : [response.data];
        setNews(newsData);
      } catch (err) {
        console.error('Error fetching news:', err);
        setError(err.response?.data?.error || 'Error al cargar noticias');
      } finally {
        setLoading(false);
      }
    };
    
    fetchNews();
  }, []);

  const handleCreateNews = () => navigate('/admin/news/new');

  const handleEditNews = (newsId) => navigate(`/admin/news/edit/${newsId}`);

  const handleDeleteNews = async (newsId) => {
    try {
      await api.delete(`/news/${newsId}`);
      setNews(prevNews => prevNews.filter(n => n.id !== newsId));
    } catch (err) {
      console.error('Error deleting news:', err);
      setError('Error al eliminar noticia');
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Gestión de Noticias
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Button 
            variant="contained" 
            startIcon={<Add />} 
            onClick={handleCreateNews}
            sx={{ mb: 2 }}
          >
            Crear Noticia
          </Button>
          
          {loading && <CircularProgress />}
          {error && <Alert severity="error">{error}</Alert>}
          
          {news.length === 0 && !loading ? (
            <Alert severity="info">No hay noticias registradas</Alert>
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
                  {news.map(item => (
                    <TableRow key={item.id}>
                      <TableCell>{item.id}</TableCell>
                      <TableCell>{item.title}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {item.image_url && <img src={item.image_url} alt={item.title} style={{ width: '50px' }} />}
                      </TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditNews(item.id)}>
                          <Edit />
                        </IconButton>
                        <IconButton onClick={() => {
                            if (window.confirm('¿Seguro que deseas eliminar esta noticia?')) {
                                handleDeleteNews(item.id);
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

export default News;