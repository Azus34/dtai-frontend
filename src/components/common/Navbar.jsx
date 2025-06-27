import { AppBar, Toolbar, Typography, Box, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { HomeOutlined, NotificationOutlined, CalendarOutlined, BookOutlined, InfoCircleOutlined } from '@ant-design/icons';

const Navbar = () => {
  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        bgcolor: '#005B4F', // Darker teal for a professional look
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // Subtle shadow for depth
        zIndex: 1300,
      }}
    >
      <Toolbar 
        sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          px: { xs: 2, md: 4 }, // Responsive padding
          py: 1, // Vertical padding for better spacing
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShdCNoJzxfIu28gWJwjfk0-dpR8jV7bb402Q&s" 
            alt="UTEQ" 
            height="50" // Slightly larger logo for prominence
            style={{ 
              borderRadius: '8px', // Rounded corners for logo
              transition: 'transform 0.3s ease', // Smooth hover effect
              '&:hover': { transform: 'scale(1.05)' } // Slight zoom on hover
            }} 
          />
          <Typography 
            variant="h5" // Larger for better hierarchy
            sx={{ 
              fontWeight: 700, 
              color: '#ffffff', 
              letterSpacing: '0.5px', // Improved readability
              fontFamily: '"Roboto", sans-serif', // Consistent typography
              display: { xs: 'none', sm: 'block' } // Hide on very small screens
            }}
          >
            División DTAI
          </Typography>
        </Box>
        <Box 
          sx={{ 
            display: 'flex', 
            gap: { xs: 1, md: 2 }, // Responsive spacing between buttons
            flexWrap: 'wrap', // Allow wrapping on smaller screens
            alignItems: 'center'
          }}
        >
          {[
            { to: '/', label: 'Inicio', icon: <HomeOutlined /> },
            { to: '/noticias', label: 'Noticias', icon: <NotificationOutlined /> },
            { to: '/eventos', label: 'Eventos', icon: <CalendarOutlined /> },
            { to: '/programas', label: 'Programas', icon: <BookOutlined /> },
            { to: '/sobre', label: 'Sobre', icon: <InfoCircleOutlined /> },
          ].map((item) => (
            <Button
              key={item.label}
              component={RouterLink}
              to={item.to}
              startIcon={item.icon}
              sx={{
                color: '#ffffff',
                textTransform: 'none', // Remove uppercase for modern look
                fontSize: { xs: '0.9rem', md: '1rem' }, // Responsive font size
                fontWeight: 500,
                px: { xs: 1, md: 2 }, // Responsive padding
                borderRadius: '8px', // Rounded buttons
                transition: 'all 0.3s ease', // Smooth transitions
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.1)', // Subtle hover background
                  transform: 'translateY(-2px)', // Lift effect on hover
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)', // Hover shadow
                },
                '&:active': {
                  transform: 'translateY(0)', // Reset on click
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;