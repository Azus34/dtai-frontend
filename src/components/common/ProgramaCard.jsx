import React from 'react';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

const ProgramaCard = ({ nombre, duracion, descripcion, imagen }) => (
  <Card
    sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: '550px', // o lo que necesites
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
      bgcolor: '#ffffff',
      transition: 'border 0.3s ease, box-shadow 0.3s ease',
      '&:hover': {
        borderColor: '#005B4F',
        boxShadow: '0 6px 20px rgba(0, 91, 79, 0.3)',
      },
    }}
  >
    <Box
      sx={{
        height: 100,
        background: `linear-gradient(180deg, rgba(0,91,79,0.2), rgba(0,91,79,0.4)), url(${imagen})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: '4px solid #005B4F',
      }}
    >
      <SchoolIcon sx={{ fontSize: 40, color: '#ffffff', opacity: 0.8 }} />
    </Box>
    <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: { xs: 1.5, sm: 2 },
        }}
      >
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: '#005B4F',
          fontSize: { xs: '1.1rem', sm: '1.2rem' },
          lineHeight: 1.3,
        }}
      >
        {nombre}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: '#374151',
          fontSize: { xs: '0.85rem', sm: '0.9rem' },
          lineHeight: 1.5,
          textAlign: 'justify',
          display: '-webkit-box',
          WebkitLineClamp: 3,          // Limita a 3 líneas
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          flexGrow: 1,
          minHeight: '4.5em',          // Asegura altura equivalente (1.5 * 3 = 4.5em)
        }}
      >
        {descripcion}
      </Typography>
      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
        <Chip
          label={duracion}
          size="small"
          sx={{
            bgcolor: '#e6f0fa',
            color: '#005B4F',
            fontWeight: 500,
            fontSize: { xs: '0.7rem', sm: '0.75rem' },
            '&:hover': { bgcolor: '#d1e5f8' },
          }}
        />
        <Chip
          label="Ver Detalles"
          size="small"
          sx={{
            bgcolor: '#005B4F',
            color: '#ffffff',
            fontWeight: 500,
            fontSize: { xs: '0.7rem', sm: '0.75rem' },
            '&:hover': { bgcolor: '#004040' },
          }}
        />
      </Box>
    </CardContent>
  </Card>
);

export default ProgramaCard;
