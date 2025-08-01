import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField, Button, Box, Container, Typography, Alert } from '@mui/material';
import api from '../api/apiService';

const EventForm = () => {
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
      api.get(`/events`)
        .then(res => {
          const event = res.data.find(e => e.id === parseInt(id));
          if (event) {
            setFormData({
              title: event.title,
              description: event.description,
              date: event.date.split('T')[0], // Format date for input
              image_url: event.image_url || ''
            });
          } else {
            setError('Evento no encontrado');
          }
        })
        .catch(() => setError('Error al cargar evento'));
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
        await api.put(`/events/${id}`, formData);
      } else {
        await api.post('/events', formData);
      }
      navigate('/admin/events');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar evento');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          {isEditing ? 'Editar Evento' : 'Crear Evento'}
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
            {isEditing ? 'Guardar Cambios' : 'Crear Evento'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default EventForm;