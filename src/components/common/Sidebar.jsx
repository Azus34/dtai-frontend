import { Box, List, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Article, Event, School, Info } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <Box sx={{
      width: 240,
      bgcolor: '#005b4f',
      color: 'white',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      pt: '64px' // Compensa la altura del Navbar
    }}>
      <List>
        <ListItemButton component={RouterLink} to="/noticias" sx={{ '&:hover': { bgcolor: '#004a40' } }}>
          <ListItemIcon sx={{ color: 'white' }}><Article /></ListItemIcon>
          <ListItemText primary="Noticias" />
        </ListItemButton>
        
        <ListItemButton component={RouterLink} to="/eventos" sx={{ '&:hover': { bgcolor: '#004a40' } }}>
          <ListItemIcon sx={{ color: 'white' }}><Event /></ListItemIcon>
          <ListItemText primary="Eventos" />
        </ListItemButton>
        
        <ListItemButton component={RouterLink} to="/programas" sx={{ '&:hover': { bgcolor: '#004a40' } }}>
          <ListItemIcon sx={{ color: 'white' }}><School /></ListItemIcon>
          <ListItemText primary="Programas" />
        </ListItemButton>
        
        <ListItemButton component={RouterLink} to="/sobre" sx={{ '&:hover': { bgcolor: '#004a40' } }}>
          <ListItemIcon sx={{ color: 'white' }}><Info /></ListItemIcon>
          <ListItemText primary="Sobre la División" />
        </ListItemButton>
      </List>
    </Box>
  );
};

export default Sidebar;