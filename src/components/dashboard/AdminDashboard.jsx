import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/apiService';
import { 
  Box, Container, Typography, 
  CircularProgress, Alert, Tabs, Tab
} from '@mui/material';
import { Person, School } from '@mui/icons-material';
import PasswordDialog from '../common/PasswordDialog';
import UsersTable from '../admin/UsersTable';
import DocentesTable from '../admin/DocentesTable';
import NotificationAlert from '../common/NotificationAlert';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [docentes, setDocentes] = useState([]);
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState({ open: false, message: '', type: 'info' });
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);
  const [selectedDocenteId, setSelectedDocenteId] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Cargar usuarios y docentes en paralelo
        const [usersResponse, docentesResponse] = await Promise.all([
          api.get('/users'),
          api.get('/docentes-usuarios')
        ]);
        
        // Procesar respuesta de usuarios
        let usersData = [];
        if (Array.isArray(usersResponse.data)) {
          usersData = usersResponse.data;
        } else if (usersResponse.data && typeof usersResponse.data === 'object') {
          usersData = [usersResponse.data];
        }
        setUsers(usersData);
        
        // Procesar respuesta de docentes
        let docentesData = [];
        if (docentesResponse.data && docentesResponse.data.success) {
          docentesData = docentesResponse.data.data || [];
        }
        setDocentes(docentesData);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.response?.data?.error || 'Error al cargar datos');
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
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
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handleCreateDocenteUser = (docenteId) => {
    setSelectedDocenteId(docenteId);
    setPasswordDialogOpen(true);
  };
  
  const handlePasswordSubmit = async (password) => {
    setPasswordDialogOpen(false);
    
    if (!selectedDocenteId || !password) {
      return;
    }
    
    try {
      // Mostrar loading
      setLoading(true);
      
      console.log('Enviando solicitud para crear usuario de docente...');
      console.log('Datos:', { docente_id: selectedDocenteId, password: '******' });
      
      // Crear usuario para el docente
      const createResponse = await api.post('/docentes-usuarios', { 
        docente_id: selectedDocenteId, 
        password 
      });
      
      console.log('Respuesta de creación:', createResponse.data);
      
      if (createResponse.data && createResponse.data.success) {
        // Recargar los datos de docentes
        const response = await api.get('/docentes-usuarios');
        if (response.data && response.data.success) {
          setDocentes(response.data.data || []);
          setNotification({
            open: true,
            message: 'Usuario creado correctamente',
            type: 'success'
          });
        }
      } else {
        throw new Error('Respuesta sin éxito');
      }
    } catch (err) {
      console.error('Error creating docente user:', err);
      
      // Detalles específicos del error para debugging
      if (err.response) {
        console.error('Error status:', err.response.status);
        console.error('Error data:', err.response.data);
      }
      
      const errorMsg = err.response?.data?.message || 
                      err.response?.data?.error || 
                      err.message || 
                      'Error desconocido';
                      
      setError('Error al crear usuario para docente: ' + errorMsg);
      setNotification({
        open: true,
        message: 'Error al crear usuario: ' + errorMsg,
        type: 'error'
      });
    } finally {
      setLoading(false);
      setSelectedDocenteId(null);
    }
  };
  
  const handleEditDocente = (docenteId) => {
    navigate(`/admin/docentes/edit/${docenteId}`);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Panel de Administración
        </Typography>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>
        ) : (
          <Box sx={{ width: '100%', mt: 2 }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs 
                value={tabValue} 
                onChange={handleTabChange}
                textColor="primary"
                indicatorColor="primary"
              >
                <Tab icon={<Person />} label="Usuarios" />
                <Tab icon={<School />} label="Docentes" />
              </Tabs>
            </Box>
            {/* Tab de Usuarios */}
            {tabValue === 0 && (
              <UsersTable 
                users={users}
                onCreateUser={handleCreateUser}
                onEditUser={handleEditUser}
                onDeleteUser={handleDeleteUser}
              />
            )}
            {/* Tab de Docentes */}
            {tabValue === 1 && (
              <DocentesTable
                docentes={docentes}
                onManageDocentesUsers={() => navigate('/admin/docentes-usuarios')}
                onEditDocente={handleEditDocente}
                onCreateDocenteUser={handleCreateDocenteUser}
              />
            )}
          </Box>
        )}
      </Box>
      {/* Dialog para crear contraseña */}
      <PasswordDialog 
        open={passwordDialogOpen} 
        onClose={() => setPasswordDialogOpen(false)}
        onSubmit={handlePasswordSubmit}
        title="Crear contraseña para usuario docente"
        entityName="docente"
      />
      {/* Notificación de éxito/error */}
      <NotificationAlert notification={notification} onClose={() => setNotification({...notification, open: false})} />
    </Container>
  );
};


export default AdminDashboard;