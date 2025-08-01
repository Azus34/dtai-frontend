import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField, Button, Box, Container, Typography, Alert } from '@mui/material';
import api from '../api/apiService';

const NewsForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    image_url: ''
  });
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      api.get(`/news`)
        .then(res => {
          const news = res.data.find(n => n.id === parseInt(id));
          if (news) {
            setFormData({
              title: news.title,
              description: news.description,
              date: news.date.split('T')[0], // Format date for input
              image_url: news.image_url || ''
            });
          } else {
            setError('Noticia no encontrada');
          }
        })
        .catch(() => setError('Error al cargar noticia'));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isEditing) {
        await api.put(`/news/${id}`, formData);
      } else {
        await api.post('/news', formData);
      }
      navigate('/admin/news');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar noticia');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          {isEditing ? 'Editar Noticia' : 'Crear Noticia'}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Título"
            name="title"
            fullWidth
            margin="normal"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <TextField
            label="Descripción"
            name="description"
            fullWidth
            margin="normal"
            multiline
            rows={4}
            value={formData.description}
            onChange={handleChange}
            required
          />
          <TextField
            label="Fecha"
            name="date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            value={formData.date}
            onChange={handleChange}
            required
          />
          <TextField
            label="URL de la Imagen"
            name="image_url"
            fullWidth
            margin="normal"
            value={formData.image_url}
            onChange={handleChange}
          />
          <Button variant="contained" type="submit" sx={{ mt: 2 }}>
            {isEditing ? 'Guardar Cambios' : 'Crear Noticia'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default NewsForm;