import React from 'react';
import {
  Typography,
  Box,
  Paper,
  Divider,
  Grid,
  Stack,
  Avatar,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import PublicIcon from '@mui/icons-material/Public';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';

const SobrePage = () => {
  return (
    <Box sx={{ px: 2, py: 6, bgcolor: '#f4f7fa', minHeight: '100vh' }}>
      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        <Paper elevation={6} sx={{ p: { xs: 3, sm: 5 }, borderRadius: 4 }}>
          <Stack spacing={4}>
            <Box textAlign="center">
              <SchoolIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
              <Typography
                variant="h3"
                component="h1"
                sx={{
                  fontWeight: 'bold',
                  color: 'primary.main',
                  mb: 1,
                  fontSize: { xs: '2rem', sm: '2.5rem' },
                }}
              >
                Universidad Tecnológica de Querétaro
              </Typography>
              <Typography variant="h6" sx={{ color: 'text.secondary', maxWidth: 700, mx: 'auto' }}>
                Una institución de excelencia, comprometida con el desarrollo tecnológico, social y productivo del país.
              </Typography>
            </Box>

            <Divider />

            <Grid container spacing={4}>
              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main', mb: 1 }}>
                    Misión
                  </Typography>
                  <Divider sx={{ mb: 2, width: 60, borderColor: 'primary.main' }} />
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    Formar profesionistas competentes, con visión tecnológica, valores y compromiso con la sociedad, a través de una educación integral, innovadora y con enfoque práctico.
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main', mb: 1 }}>
                    Visión
                  </Typography>
                  <Divider sx={{ mb: 2, width: 60, borderColor: 'primary.main' }} />
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    Ser una universidad líder en educación tecnológica superior, reconocida por su calidad académica, innovación, vinculación con el sector productivo y contribución al desarrollo sostenible.
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            <Divider />

            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main', mb: 2 }}>
                Valores Institucionales
              </Typography>
              <Grid container spacing={3}>
                {[
                  { icon: <PeopleAltIcon />, title: 'Respeto' },
                  { icon: <EmojiObjectsIcon />, title: 'Innovación' },
                  { icon: <PublicIcon />, title: 'Responsabilidad Social' },
                  { icon: <SchoolIcon />, title: 'Excelencia Académica' },
                ].map((item, index) => (
                  <Grid item xs={6} sm={3} key={index}>
                    <Box textAlign="center">
                      <Avatar sx={{ bgcolor: 'primary.main', mx: 'auto', mb: 1 }}>
                        {item.icon}
                      </Avatar>
                      <Typography variant="subtitle1" sx={{ fontWeight: 500 }}>
                        {item.title}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            <Divider />

            <Box>
              <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main', mb: 1 }}>
                Acerca de la UTEQ
              </Typography>
              <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                Fundada en 1994, la UTEQ ofrece programas educativos de Técnico Superior Universitario (TSU) e Ingeniería en modalidad escolarizada y dual. Ha sido reconocida por su modelo educativo basado en competencias, su fuerte vinculación con la industria y su compromiso con la innovación, el emprendimiento y la sustentabilidad.
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
};

export default SobrePage;
