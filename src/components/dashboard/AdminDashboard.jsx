import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/apiService';
import { 
  Box, Button, Container, Typography, 
  Table, TableBody, TableCell, TableContainer, 
  TableHead, TableRow, Paper, IconButton,
  CircularProgress,
  Alert
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await api.get('/users');
        
        // Convertir objeto individual a array si es necesario
        let usersData = [];
        if (Array.isArray(response.data)) {
          usersData = response.data;
        } else if (response.data && typeof response.data === 'object') {
          // Si es un objeto individual, lo convertimos a array
          usersData = [response.data];
        }
        
        setUsers(usersData);
      } catch (err) {
        console.error('Error fetching users:', err);
        setError(err.response?.data?.error || 'Error al cargar usuarios');
      } finally {
        setLoading(false);
      }
    };
    
    fetchUsers();
  }, []);

  const handleCreateUser = () => navigate('/admin/users/new');

  const handleEditUser = (userId) => navigate(`/admin/users/edit/${userId}`);

  const handleDeleteUser = async (userId) => {
    try {
      await api.delete(`/users/${userId}`);
      setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
    } catch (err) {
      console.error('Error deleting user:', err);
      setError('Error al eliminar usuario');
    }
  };

   return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Panel de Administración
        </Typography>
        
        <Box sx={{ mt: 4 }}>
          <Button 
            variant="contained" 
            startIcon={<Add />} 
            onClick={handleCreateUser}
            sx={{ mb: 2 }}
          >
            Crear Usuario
          </Button>
          
          {users.length === 0 ? (
            <Alert severity="info">No hay usuarios registrados</Alert>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>Nombre</TableCell>
                    <TableCell>Email</TableCell>
                    <TableCell>Rol</TableCell>
                    <TableCell>Estado</TableCell>
                    <TableCell>Acciones</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.map(user => (
                    <TableRow key={user.id}>
                      <TableCell>{user.id}</TableCell>
                      <TableCell>{user.nombre}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.rol}</TableCell>
                      <TableCell>{user.activo ? 'Activo' : 'Inactivo'}</TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleEditUser(user.id)}>
                          <Edit />
                        </IconButton>
                        <IconButton onClick={() => {
                            if (window.confirm('¿Seguro que deseas desactivar este usuario?')) {
                                handleDeleteUser(user.id);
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

export default AdminDashboard;