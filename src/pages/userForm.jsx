import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField, Button, Box, Container, Typography, MenuItem, Alert } from '@mui/material';
import api from '../api/apiService';

const UserForm = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    rol: 'docente',
    activo: true
  });
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setIsEditing(true);
      api.get(`/users`)
        .then(res => {
          const user = res.data.find(u => u.id === parseInt(id));
          if (user) {
            setFormData({
              nombre: user.nombre,
              email: user.email,
              rol: user.rol,
              activo: user.activo
            });
          } else {
            setError('Usuario no encontrado');
          }
        })
        .catch(() => setError('Error al cargar usuario'));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'activo' ? value === 'true' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isEditing) {
        await api.put(`/users/${id}`, formData);
      } else {
        await api.post('/users', { ...formData, password: 'temporal123' }); // Contraseña temporal
      }
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar usuario');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          {isEditing ? 'Editar Usuario' : 'Crear Usuario'}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Nombre"
            name="nombre"
            fullWidth
            margin="normal"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <TextField
            label="Correo electrónico"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <TextField
            select
            label="Rol"
            name="rol"
            fullWidth
            margin="normal"
            value={formData.rol}
            onChange={handleChange}
          >
            <MenuItem value="administrador">Administrador</MenuItem>
            <MenuItem value="docente">Docente</MenuItem>
          </TextField>

          {isEditing && (
            <TextField
              select
              label="Estado"
              name="activo"
              fullWidth
              margin="normal"
              value={formData.activo.toString()}
              onChange={handleChange}
            >
              <MenuItem value="true">Activo</MenuItem>
              <MenuItem value="false">Inactivo</MenuItem>
            </TextField>
          )}

          <Button variant="contained" type="submit" sx={{ mt: 2 }}>
            {isEditing ? 'Guardar Cambios' : 'Crear Usuario'}
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default UserForm;
