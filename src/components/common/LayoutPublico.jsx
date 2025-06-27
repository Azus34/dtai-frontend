import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Box } from '@mui/material';

const LayoutPublico = () => {
  return (
    <Box sx={{ 
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh'
    }}>
      <Navbar />
      
      <Box 
        component="main"
        sx={{
          flex: 1,
          padding: '1rem',
          marginTop: '64px' // Ajuste para el Navbar
        }}
      >
        <Outlet />
      </Box>
      
      <Footer />
    </Box>
  );
};

export default LayoutPublico;