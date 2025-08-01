import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/apiService';
import { 
  Box, Button, Container, Typography, 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton,
  CircularProgress, Alert
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        setLoading(true);
        const response = await api.get('/programs');
        let programsData = Array.isArray(response.data) ? response.data : [response.data];
        setPrograms(programsData);
      } catch (err) {
        console.error('Error fetching programs:', err);
        setError(err.response?.data?.error || 'Error al cargar programas');
      } finally {
        setLoading(false);
      }
    };
    
    fetchPrograms();
  }, []);

  const handleCreateProgram = () => navigate('/admin/programs/new');

  const handleEditProgram = (programId) => navigate(`/admin/programs/edit/${programId}`);

  const handleDeleteProgram = async (programId) => {
    try {
      await api.delete(`/programs/${programId}`);
      setPrograms(prevPrograms => prevPrograms.filter(p => p.id !== programId));
    } catch (err) {
      console.error('Error deleting program:', err);
      setError('Error al eliminar programa');
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Gestión de Programas Educativos
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Button 
            variant="contained" 
            startIcon={<Add />} 
            onClick={handleCreateProgram}
            sx={{ mb: 2 }}
          >
            Crear Programa
          </Button>
          
          {loading && <CircularProgress />}
          {error && <Alert severity="error">{error}</Alert>}
          
          {programs.length === 0 && !loading ? (
            <Alert severity="info">No hay programas registrados</Alert>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Descripción</TableCell>
                    <TableCell>Nivel</TableCell>
                    <TableCell>Duración</TableCell>
                    <TableCell>Imagen</TableCell>
                    <TableCell>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {programs.map(program => (
                    <TableRow key={program.id}>
                      <TableCell>{program.id}</TableCell>
                      <TableCell>{program.name}</TableCell>
                      <TableCell>{program.description}</TableCell>
                      <TableCell>{program.level}</TableCell>
                      <TableCell>{program.duration}</TableCell>
                      <TableCell>
                        {program.image_url && <img src={program.image_url} alt={program.name} style={{ width: '50px' }} />}
                      </TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditProgram(program.id)}>
                          <Edit />
                        </IconButton>
                        <IconButton onClick={() => {
                            if (window.confirm('¿Seguro que deseas eliminar este programa?')) {
                                handleDeleteProgram(program.id);
                            }
                        }}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default Programs;