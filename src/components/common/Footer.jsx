import { Box, Typography, Divider, IconButton } from '@mui/material';
import { Facebook, Twitter, Instagram, Email } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box 
      component="footer"
      sx={{
        width: '100%',
        bgcolor: '#005b4f',
        color: 'white',
        padding: '1rem',
        marginTop: 'auto',
        textAlign: 'center'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: '1rem', mb: '0.5rem' }}>
        <IconButton sx={{ color: 'white', p: 0 }} href="#" aria-label="Facebook">
          <Facebook fontSize="small" />
        </IconButton>
        <IconButton sx={{ color: 'white', p: 0 }} href="#" aria-label="Twitter">
          <Twitter fontSize="small" />
        </IconButton>
        <IconButton sx={{ color: 'white', p: 0 }} href="#" aria-label="Instagram">
          <Instagram fontSize="small" />
        </IconButton>
        <IconButton sx={{ color: 'white', p: 0 }} href="mailto:contacto@dtai.uteq.edu.mx" aria-label="Email">
          <Email fontSize="small" />
        </IconButton>
      </Box>
      
      <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', mb: '0.5rem' }} />
      
      <Typography variant="caption" component="p">
        © {new Date().getFullYear()} DTAI - UTEQ
      </Typography>
    </Box>
  );
};

export default Footer;