import { useState, useEffect } from 'react';
import ProgramaCard from '../components/common/ProgramaCard';
import {
  Grid,
  Typography,
  Box,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Chip,
  Stack,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import api from '../api/apiService';

const ProgramasPage = () => {
  const [programas, setProgramas] = useState([]);
  const [open, setOpen] = useState(false);
  const [programaSeleccionado, setProgramaSeleccionado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch programs from API
  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setLoading(true);
        const response = await api.get('/programs');
        console.log('Raw API response:', response); // Log full response
        console.log('API response data:', response.data); // Log response data
        const programsData = Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data.data)
          ? response.data.data
          : [response.data].filter(Boolean); // Handle single object or nested data
        console.log('Processed programsData:', programsData); // Log processed data
        // Map database fields and mock missing fields
        const formattedPrograms = programsData
          .map((programa) => ({
            id: programa.id,
            nombre: programa.name,
            duracion: programa.duration,
            descripcion: programa.description,
            perfilEgreso: 'Perfil por definir', // Mocked since not in DB
            modalidad: 'Presencial', // Mocked since not in DB
            requisitos: 'Bachillerato', // Mocked since not in DB
            imagen: programa.image_url || 'https://via.placeholder.com/400x120?text=Programa',
          }))
          .sort((a, b) => a.nombre.localeCompare(b.nombre)); // Sort alphabetically
        console.log('Formatted programs:', formattedPrograms); // Log final formatted data
        setProgramas(formattedPrograms);
      } catch (err) {
        console.error('Error fetching programs:', err);
        setError(err.response?.data?.error || 'Error al cargar programas');
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  const handleOpen = (programa) => {
    console.log('Selected program:', programa); // Log selected program
    setProgramaSeleccionado(programa);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setProgramaSeleccionado(null);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, bgcolor: '#f8fafc', minHeight: '100vh' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, pl: { xs: 1, sm: 2 } }}>
        <SchoolIcon sx={{ fontSize: { xs: 24, sm: 32 }, mr: 1.5, color: '#005B4F' }} />
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 700,
            color: '#005B4F',
            fontFamily: '"Roboto", sans-serif',
            fontSize: { xs: '1.6rem', sm: '2rem', md: '2.2rem' },
          }}
        >
          Programas Académicos
        </Typography>
      </Box>

      <Divider sx={{ mb: 3, borderColor: '#d1d5db', borderWidth: '1px' }} />

      {loading ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            Cargando programas...
          </Typography>
        </Box>
      ) : error ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="error">
            {error}
          </Typography>
        </Box>
      ) : programas.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No se encontraron programas.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={{ xs: 2, sm: 2.5 }} alignItems="stretch">
          {programas.map((programa) => (
            <Grid
              item
              xs={12}
              sm={6}
              key={programa.id} // Use id for unique key
              sx={{
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <Box
                onClick={() => handleOpen(programa)}
                sx={{
                  flexGrow: 1,
                  height: '100%',
                  display: 'flex',
                }}
              >
                <ProgramaCard {...programa} />
              </Box>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            borderRadius: '12px',
            boxShadow: '0 6px 24px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        <DialogTitle
          sx={{
            bgcolor: '#005B4F',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: { xs: '1.2rem', sm: '1.4rem' },
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <SchoolIcon sx={{ fontSize: { xs: 20, sm: 24 } }} />
          {programaSeleccionado?.nombre}
        </DialogTitle>
        <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography
            variant="subtitle1"
            fontWeight="bold"
            gutterBottom
            sx={{ color: '#005B4F', fontSize: { xs: '1rem', sm: '1.1rem' } }}
          >
            Descripción
          </Typography>
          <Typography
            paragraph
            sx={{ color: '#374151', fontSize: { xs: '0.9rem', sm: '0.95rem' }, lineHeight: 1.6 }}
          >
            {programaSeleccionado?.descripcion}
          </Typography>

          <Typography
            variant="subtitle1"
            fontWeight="bold"
            gutterBottom
            sx={{ color: '#005B4F', fontSize: { xs: '1rem', sm: '1.1rem' } }}
          >
            Perfil de Egreso
          </Typography>
          <Typography
            paragraph
            sx={{ color: '#374151', fontSize: { xs: '0.9rem', sm: '0.95rem' }, lineHeight: 1.6 }}
          >
            {programaSeleccionado?.perfilEgreso}
          </Typography>

          <Stack direction="row" spacing={1} sx={{ my: 2, flexWrap: 'wrap', gap: 1 }}>
            <Chip label={`Duración: ${programaSeleccionado?.duracion}`} variant="outlined" sx={chipStyle} />
            <Chip label={`Modalidad: ${programaSeleccionado?.modalidad}`} variant="outlined" sx={chipStyle} />
            <Chip label={`Requisitos: ${programaSeleccionado?.requisitos}`} variant="outlined" sx={chipStyle} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: { xs: 1.5, sm: 2 } }}>
          <Button onClick={handleClose} sx={buttonStyle} variant="outlined">Cerrar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

const chipStyle = {
  borderColor: '#005B4F',
  color: '#005B4F',
  fontSize: { xs: '0.75rem', sm: '0.8rem' },
  fontWeight: 500,
  '&:hover': { bgcolor: '#005B4F', color: '#ffffff' },
};

const buttonStyle = {
  textTransform: 'none',
  borderColor: '#005B4F',
  color: '#005B4F',
  fontWeight: 500,
  borderRadius: '6px',
  px: { xs: 1.5, sm: 2 },
  fontSize: { xs: '0.8rem', sm: '0.85rem' },
  '&:hover': {
    bgcolor: '#005B4F',
    color: '#ffffff',
    borderColor: '#005B4F',
  },
};

export default ProgramasPage;