import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField, Button, Box, Container, Typography, MenuItem, Alert } from '@mui/material';
import api from '../api/apiService';

const ProgramForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    level: 'básico',
    duration: '',
    image_url: ''
  });
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
  if (id) {
    setIsEditing(true);
    api.get(`/programs`)
      .then(res => {
        const data = Array.isArray(res.data) ? res.data : [res.data]; // 🔧 esto lo adapta
        const program = data.find(p => p.id === parseInt(id));
        if (program) {
          setFormData({
            name: program.name,
            description: program.description,
            level: program.level,
            duration: program.duration,
            image_url: program.image_url || ''
          });
        } else {
          setError('Programa no encontrado');
        }
      })
      .catch(err => {
        console.error("Error al cargar programa:", err);
        setError('Error al cargar programa');
      });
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
        await api.put(`/programs/${id}`, formData);
      } else {
        await api.post('/programs', formData);
      }
      navigate('/admin/programs');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar programa');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          {isEditing ? 'Editar Programa' : 'Crear Programa'}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Nombre"
            name="name"
            fullWidth
            margin="normal"
            value={formData.name}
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
            select
            label="Nivel"
            name="level"
            fullWidth
            margin="normal"
            value={formData.level}
            onChange={handleChange}
            required
          >
            <MenuItem value="básico">Básico</MenuItem>
            <MenuItem value="intermedio">Intermedio</MenuItem>
            <MenuItem value="avanzado">Avanzado</MenuItem>
          </TextField>
          <TextField
            label="Duración"
            name="duration"
            fullWidth
            margin="normal"
            value={formData.duration}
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
            {isEditing ? 'Guardar Cambios' : 'Crear Programa'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default ProgramForm;