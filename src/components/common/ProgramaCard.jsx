import { Card, CardContent, Typography, Box } from '@mui/material';

const ProgramaCard = ({ nombre, duracion, descripcion, imagen }) => {
  return (
    <Card
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
        bgcolor: '#ffffff',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        border: '1px solid #e5e7eb',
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
          background: `linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.4)), url(${imagen})`,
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
          {nombre}
        </Typography>
      </Box>
      <CardContent sx={{ flexGrow: 1, p: { xs: 1.5, sm: 2 }, pt: 1.5 }}>
        <Typography
          variant="body2"
          sx={{
            color: '#6b7280',
            fontSize: { xs: '0.8rem', sm: '0.85rem' },
            fontWeight: 400,
            mb: 1,
          }}
        >
          Duración: {duracion}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: '#374151',
            fontSize: { xs: '0.85rem', sm: '0.9rem' },
            lineHeight: 1.5,
            textAlign: 'justify',
          }}
        >
          {descripcion}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProgramaCard;