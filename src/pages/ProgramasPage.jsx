import React, { useState } from 'react';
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

const programas = [
  {
    nombre: 'Ingeniería en Mecatrónica',
    duracion: '9 semestres',
    descripcion:
      'Integra electrónica, mecánica y programación en sistemas inteligentes para automatización industrial y robótica avanzada.',
    perfilEgreso:
      'Diseña sistemas mecatrónicos, controla robots y automatiza procesos industriales.',
    modalidad: 'Presencial',
    requisitos: 'Bachillerato en área tecnológica.',
    imagen: 'https://via.placeholder.com/400x120?text=Mecatrónica',
  },
  {
    nombre: 'Ingeniería en Software',
    duracion: '8 semestres',
    descripcion:
      'Forma profesionales en desarrollo de software, con énfasis en aplicaciones web, móviles y sistemas embebidos.',
    perfilEgreso:
      'Desarrolla software escalable, implementa soluciones tecnológicas y lidera proyectos de TI.',
    modalidad: 'Presencial y en línea',
    requisitos: 'Bachillerato en ciencias o tecnología.',
    imagen: 'https://via.placeholder.com/400x120?text=Software',
  },
  {
    nombre: 'Licenciatura en Inteligencia Artificial',
    duracion: '8 semestres',
    descripcion:
      'Capacita en el diseño y aplicación de algoritmos de IA para resolver problemas complejos en diversos sectores.',
    perfilEgreso:
      'Crea modelos de machine learning, analiza datos y desarrolla sistemas inteligentes.',
    modalidad: 'Presencial',
    requisitos: 'Bachillerato con enfoque en matemáticas.',
    imagen: 'https://via.placeholder.com/400x120?text=IA',
  },
];

// Ordenar alfabéticamente
programas.sort((a, b) => a.nombre.localeCompare(b.nombre));

const ProgramasPage = () => {
  const [open, setOpen] = useState(false);
  const [programaSeleccionado, setProgramaSeleccionado] = useState(null);

  const handleOpen = (programa) => {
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

      <Grid container spacing={{ xs: 2, sm: 2.5 }} alignItems="stretch">
        {programas.map((programa, i) => (
          <Grid
  item
  xs={12}
  sm={6}
  key={i}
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
